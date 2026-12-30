import { searchInstitutions } from "@/lib/institutionStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  return Response.json({ results: await searchInstitutions(query) });
}
