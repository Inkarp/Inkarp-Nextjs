// Who gets each form's notification email (server only).
//
// These are the live site's lists, copied from the old site's backend
// (inkarppersonal/backend-inkarp/routes, 22 Dec 2026), so everyone who gets the
// live site's form emails keeps getting them after go-live. Forms the live site
// doesn't have (product tools, quote list, catalogue downloads, Solution
// Finder, search requests, blog comments, feedback) use DEFAULT_RECIPIENTS, the
// live site's product-enquiry list.
//
// On top of the live site's lists, shatodeep@ gets every form except Careers
// (22 Dec 2026).
//
// mailer.js also adds MAIL_TO from the server's .env and sharath@inkarp.co.in
// to every notification, so nobody who gets them today drops off.

const INFO = "info@inkarp.co.in";
const PAVAN = "venkatapavan@inkarp.co.in";
const SHATODEEP = "shatodeep@inkarp.co.in";
const SHARATH = "sharath@inkarp.co.in";

// Live site: /api/enquiry (product enquiry).
const PRODUCT_ENQUIRY = [INFO, PAVAN, SHATODEEP, SHARATH];

export const DEFAULT_RECIPIENTS = PRODUCT_ENQUIRY;

// Live site: /api/service, plus Shatodeep.
const SERVICE = [INFO, "service@inkarp.co.in", PAVAN, SHATODEEP, SHARATH];

export const FORM_RECIPIENTS = {
  // Live site: /api/contact. It sends to the old server's own mail account
  // (EMAIL_USER in its .env); info@ is the company inbox that stands in for it.
  // Shatodeep added (not on the live list).
  contact: [INFO, PAVAN, SHATODEEP, SHARATH],
  service: SERVICE,
  // A service request made inside Ask Dexter goes to the same people. The
  // chat's other forms use DEFAULT_RECIPIENTS, the same list as `contact`.
  "chat-service": SERVICE,
  // Live site: /api/webinar.
  webinar: [INFO, PAVAN, SHATODEEP, SHARATH],
  // Live site: /api/catalyst (CATALYSTCue physical copy).
  catalyst: ["apoorva@inkarp.co.in", INFO, PAVAN, SHATODEEP, SHARATH],
  // Live site: /api/careers (no Shatodeep: these carry the applicant's resume).
  career: ["recruit@inkarp.co.in", INFO, PAVAN, SHARATH],
  // The product enquiry form and the multi-product quote list.
  "demo-booking": PRODUCT_ENQUIRY,
  "quote-basket": PRODUCT_ENQUIRY,
};

// Who is told when a form does not work, and gets the daily report about the
// forms (formAlerts.js, formWatch.js). These emails are about the website, not
// enquiries, so MAIL_TO is not added to them.
export const ALERT_RECIPIENTS = [SHARATH];

export function recipientsFor(formType) {
  return FORM_RECIPIENTS[formType] ?? DEFAULT_RECIPIENTS;
}

// Joins address lists (arrays or comma-separated strings) into one list, each
// address once, so nobody gets the same email twice.
export function mergeRecipients(...lists) {
  const seen = new Map();
  for (const list of lists) {
    const addresses = Array.isArray(list) ? list : String(list ?? "").split(",");
    for (const raw of addresses) {
      const address = String(raw ?? "").trim();
      if (address && !seen.has(address.toLowerCase())) seen.set(address.toLowerCase(), address);
    }
  }
  return [...seen.values()];
}
