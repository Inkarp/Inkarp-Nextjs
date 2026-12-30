import { formHealth } from "@/lib/formWatch";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Whether the forms can save and email, for the check that runs outside this
 * server (.github/workflows/form-check.yml). It says which part is failing,
 * never why. `practice` tells the check that this version knows practice runs.
 */
export async function GET() {
  const { failing, checkedAt } = await formHealth();
  return Response.json(
    { ok: failing.length === 0, failing, checkedAt, practice: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}
