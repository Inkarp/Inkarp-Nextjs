import { getDb } from "@/lib/mongodb";
import { ensureFinderOptions, FINDER_OPTION_TYPES } from "@/lib/finderOptionStore";
import { normalizeFinderText } from "@/lib/solutionFinder";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanType(value) {
  return FINDER_OPTION_TYPES.has(value) ? value : "";
}

function publicOption(option) {
  return { value: option.value, label: option.label, description: option.description ?? "", userAdded: option.source === "visitor" };
}

// Read only: a new word is saved with its visitor's email when the finder is
// submitted (recordFinderChoice), never on its own.
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const type = cleanType(params.get("type"));
  const query = normalizeFinderText(params.get("q") ?? "").slice(0, 100);
  if (!type) return Response.json({ results: [] }, { status: 400 });

  try {
    const db = await getDb();
    await ensureFinderOptions(db);
    const filter = { type, status: "active" };
    if (query) filter.normalizedLabel = { $regex: query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    const records = await db.collection("finderOptions")
      .find(filter, { projection: { _id: 0, value: 1, label: 1, description: 1, source: 1 } })
      .sort({ source: 1, label: 1 })
      .limit(30)
      .toArray();
    return Response.json({ results: records.map(publicOption) });
  } catch (error) {
    console.error("[finder-options] load failed:", error.message);
    return Response.json({ results: [] }, { status: 500 });
  }
}
