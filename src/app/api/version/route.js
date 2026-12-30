export const dynamic = "force-dynamic";

/** The version this server runs, for pages opened before a deploy (src/lib/siteUpdate.js). */
export function GET() {
  return Response.json({ version: process.env.SITE_VERSION }, { headers: { "Cache-Control": "no-store" } });
}
