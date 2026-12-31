import { getDb } from "@/lib/mongodb";
import { findCatalogProducts } from "@/lib/productsCatalogPage";
import { normalizeTracking } from "@/lib/serverTracking";

// Saves what visitors search for (src/lib/searchLog.js sends it), so real search
// demand can inform the catalogue and SEO: one row per search in `searchLogs`.
// - query: exactly as typed, mistakes included
// - correctedTo: the spelling the website searched for instead, if any
// - result: "found", "corrected", "closest" (no product has every word) or "none"
// - resultsCount: how many products were shown
// - clicked: the result they opened, or null
// A row is updated when the same search goes on, or when a result is opened.

export const runtime = "nodejs";

const MAX_QUERY = 200;
const MAX_FILTERS = 50;

// Search logs grow with every visitor forever, so Mongo expires them after
// 180 days. Created once per process — a repeat createIndex is a no-op anyway.
let ttlIndexReady = null;

const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const texts = (value) => (Array.isArray(value) ? value.slice(0, MAX_FILTERS).map((item) => text(item, 120)).filter(Boolean) : []);

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const query = text(body?.query, MAX_QUERY);

  if (!query) {
    return Response.json({ success: false, error: "Missing query" }, { status: 400 });
  }

  const filters = { brands: texts(body.brands), industries: texts(body.industries), applications: texts(body.applications) };
  const { products, correctedTo, closest } = findCatalogProducts({ q: query, ...filters });
  const clicked = { name: text(body.clicked?.name, 200), href: text(body.clicked?.href, 300) };
  const now = new Date();
  const row = {
    query,
    correctedTo,
    result: !products.length ? "none" : closest ? "closest" : correctedTo ? "corrected" : "found",
    resultsCount: products.length,
    source: text(body.source, 60),
    ...filters,
    // Same visitor/campaign tracking the forms store, as on the Being site.
    tracking: normalizeTracking(body, request),
    timestamp: now,
    ...(clicked.href ? { clicked } : {}),
  };

  // Pages opened before this version send no id; each of their searches is a row.
  const searchId = /^[0-9a-f]{32}$/.test(body.searchId) ? body.searchId : crypto.randomUUID().replaceAll("-", "");

  try {
    const db = await getDb();
    ttlIndexReady ??= db
      .collection("searchLogs")
      .createIndex({ createdAt: 1 }, { expireAfterSeconds: 180 * 86400 })
      .catch(() => {
        ttlIndexReady = null;
      });
    await ttlIndexReady;
    await db.collection("searchLogs").updateOne(
      { _id: searchId },
      // The 180-day expiry index above is on createdAt.
      { $set: row, $setOnInsert: { createdAt: now, ...(clicked.href ? {} : { clicked: null }) } },
      { upsert: true }
    );
  } catch (error) {
    console.error("[search-log] failed to save:", error.message);
    return Response.json({ success: false, error: "Could not save search" }, { status: 500 });
  }

  return Response.json({ success: true });
}
