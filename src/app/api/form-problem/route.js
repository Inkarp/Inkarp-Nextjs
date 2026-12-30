import { reportFormProblem } from "@/lib/formAlerts";
import { PRACTICE_HEADER } from "@/lib/formPractice";
import { FORM_LABELS } from "@/lib/formTypes";
import { createRateLimiter } from "@/lib/rateLimit";

export const runtime = "nodejs";

const FORM_BY_ADDRESS = {
  "/api/careers/submit": "Career application",
  "/api/catalogue/request-otp": "Catalogue download",
  "/api/catalogue/verify-otp": "Catalogue download (code step)",
  "/api/solution-finder": "Solution Finder",
};

const FORM_NAMES = new Set([...Object.values(FORM_LABELS), ...Object.values(FORM_BY_ADDRESS)]);

// The browser sends the address the form posts to; the outside check
// (.github/scripts/form-check.mjs) sends the form's name.
function formName({ form, address = "", formType = "" }) {
  if (FORM_NAMES.has(form)) return form;
  if (address === "/api/forms") return FORM_LABELS[formType];
  if (String(address).startsWith("/api/solution-finder/")) return "Solution Finder report by email";
  return FORM_BY_ADDRESS[address];
}

const text = (value, length) => (typeof value === "string" ? value.slice(0, length) : "");
const isRateLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 5 });

/** A form did not go through, as seen from the browser (src/lib/postForm.js). */
export async function POST(request) {
  const received = new Response(null, { status: 204 });
  if (request.headers.get(PRACTICE_HEADER) || isRateLimited(request)) return received;

  const body = await request.json().catch(() => null);
  const form = body && typeof body === "object" ? formName(body) : undefined;
  if (!form) return Response.json({ success: false }, { status: 400 });

  reportFormProblem({
    form,
    step: "browser",
    error: text(body.problem, 300) || "No reason given.",
    visitor: body.visitor,
    note: body.visitor ? "It did not reach us. Please contact the visitor with the details below." : "",
    page: text(body.page, 300),
  });
  return received;
}
