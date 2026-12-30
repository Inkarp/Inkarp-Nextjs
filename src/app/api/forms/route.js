import { getDb } from "@/lib/mongodb";
import { createRateLimiter, tooManySubmissions } from "@/lib/rateLimit";
import { recipientsFor } from "@/lib/formRecipients";
import { notifyTeam, reportFormProblem, thankVisitor } from "@/lib/formAlerts";
import { withPractice } from "@/lib/formPractice";
import { FORM_LABELS, REQUIRED_FIELDS } from "@/lib/formTypes";
import { normalizeTracking, omitTrackingFields } from "@/lib/serverTracking";
import {
  isValidEmail,
  validateProductEnquiry,
  validateQuoteRequest,
} from "@/lib/formValidation";

// Phone-style fields across the forms. Only a digit count is checked, so
// international numbers in any format still go through.
const PHONE_FIELDS = ["phone", "contact", "contactNumber", "mobileNumber"];

function validate(formType, fields) {
  const required = REQUIRED_FIELDS[formType] || [];
  const missing = required.filter((field) => !String(fields[field] ?? "").trim());
  return missing;
}

function acknowledgementFor(formType) {
  switch (formType) {
    case "contact":
      return "Thank you for contacting Inkarp. We have received your enquiry and our team will get back to you shortly.";
    case "webinar":
      return "We have received your webinar registration. Our team will share the joining information with you soon.";
    case "catalyst":
      return "We have received your request for a CATALYSTCue physical copy. Our team will contact you for delivery confirmation.";
    case "feedback":
      return "We have received your feedback. Thank you for sharing your interests with us.";
    case "blog-comment":
      return "We have received your blog comment submission. Thank you for engaging with Inkarp.";
    case "product-search-no-results":
      return "We have received your product search request. Our team will check the query and get back to you with suitable options.";
    case "service":
    case "chat-service":
      return "We have received your service request. Our service team will contact you shortly.";
    case "setup-configurator":
      return "We have received your setup configuration. Our team will review it and get back to you with a complete quotation.";
    case "scenario-picker":
      return "We have received the scenario you selected. Our team will review it and get back to you with guidance.";
    case "readiness-checklist":
      return "We have received your installation readiness checklist. Our team will confirm what still needs to be arranged.";
    case "workflow-score":
      return "We have received your workflow score submission. Our team will get back to you on how to simplify the steps you selected.";
    case "suitability-check":
      return "We have received your suitability check results. Our team will confirm the best fit for your workflow.";
    case "fit-quiz":
      return "We have received your quiz results. Our team will confirm the best configuration for your workflow.";
    case "config-wizard":
      return "We have received your configuration. Our team will confirm availability and pricing.";
    case "roi-calculator":
      return "We have received your ROI estimate. Our team will follow up with a tailored quote.";
    case "metric-calculator":
      return "Thanks for sending your numbers. An Inkarp specialist will confirm the right configuration against them.";
    case "solvent-calculator":
      return "We have received your solvent recovery estimate. Our team will follow up with a tailored quote.";
    case "quote-basket":
      return "Thanks for your quote request. An Inkarp specialist will come back to you with pricing and availability for every product on your list.";
    case "demo-booking":
    case "chat-quote":
      return "We have received your quote request. Our team will get back to you with pricing and availability shortly.";
    case "chat-product":
      return "We have received your product enquiry. Our team will get back to you shortly.";
    case "chat-expert":
      return "We have received your request to talk to an expert. Our team will contact you shortly.";
    case "chat-finder":
      return "We have received your product finder answers. Our team will get back to you with the right recommendation.";
    default:
      return "We have received your enquiry and our team will get back to you soon.";
  }
}

// A person rarely sends more than a few forms in ten minutes; a bot sends hundreds.
const isRateLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 8 });

export const POST = withPractice(async function POST(request) {
  if (isRateLimited(request)) return tooManySubmissions();
  const body = await request.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return Response.json({ success: false, message: "Invalid submission" }, { status: 400 });
  }

  const { formType = "contact", ...fields } = body;
  const missing = validate(formType, fields);

  if (missing.length) {
    return Response.json(
      { success: false, message: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  // Every form that asks for an email or phone gets a basic format check, so
  // junk such as "not-an-email" never reaches the inbox or the database.
  // Empty optional fields are left alone; required ones were checked above.
  if (typeof fields.email === "string" && fields.email.trim() && !isValidEmail(fields.email)) {
    return Response.json(
      { success: false, message: "Enter a valid email address.", errors: { email: "Enter a valid email address." } },
      { status: 400 }
    );
  }
  const badPhone = PHONE_FIELDS.find((key) => {
    if (typeof fields[key] !== "string" || !fields[key].trim()) return false;
    const digits = fields[key].replace(/\D/g, "").length;
    return digits < 7 || digits > 15;
  });
  if (badPhone) {
    return Response.json(
      { success: false, message: "Enter a valid phone number.", errors: { [badPhone]: "Enter a valid phone number." } },
      { status: 400 }
    );
  }

  // Re-run the product enquiry rules here; the browser checks are a
  // convenience, not a guarantee.
  if (formType === "quote-basket") {
    const errors = validateQuoteRequest(fields);
    if (!Array.isArray(fields.items) || fields.items.length === 0) {
      errors.items = "Add at least one product to your quote list.";
    }
    if (Object.keys(errors).length) {
      return Response.json(
        { success: false, message: "Please correct the highlighted fields.", errors },
        { status: 400 }
      );
    }
  }

  if (formType === "demo-booking") {
    const errors = validateProductEnquiry(fields);
    if (Object.keys(errors).length) {
      return Response.json(
        { success: false, message: "Please correct the highlighted fields.", errors },
        { status: 400 }
      );
    }
  }

  const tracking = normalizeTracking(fields, request);
  const submission = {
    formType,
    formLabel: FORM_LABELS[formType] ?? formType,
    ...omitTrackingFields(fields),
    tracking,
    submittedAt: new Date(),
  };

  // sendFormNotification drops object-valued fields, so a basket would email as
  // a request with no products on it. Flatten it to a readable list; the raw
  // `items` array is still stored for reporting.
  // A quote request gets a reference number for the team only: it is in the
  // team's email and the stored record, and never sent back to the visitor.
  if (formType === "quote-basket") {
    const now = new Date();
    const stamp = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, "0"))
      .join("");
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    submission.reference = `INK/RFQ/${stamp}/${suffix}`;
  }

  if (formType === "quote-basket" && Array.isArray(fields.items)) {
    submission.productCount = fields.items.length;
    submission.products = fields.items
      .map((item, index) => {
        const brand = item?.principalName ? ` (${item.principalName})` : "";
        return `${index + 1}. ${item?.name ?? "Unnamed product"}${brand}`;
      })
      .join(String.fromCharCode(10));
  }

  const form = submission.formLabel;
  let saved = false;

  try {
    const db = await getDb();
    await db.collection("formSubmissions").insertOne(submission);
    saved = true;
  } catch (error) {
    reportFormProblem({ form, step: "database", error, visitor: submission });
  }

  const notificationSent = await notifyTeam(form, {
    subject: `New ${form} submission`,
    fields: submission,
    tracking,
    replyTo: fields.email,
    to: recipientsFor(formType),
  });

  await thankVisitor(form, {
    to: fields.email,
    name: fields.name || fields.customerName,
    intro: acknowledgementFor(formType),
  });

  if (!saved && !notificationSent) {
    return Response.json(
      { success: false, message: "Could not submit your request. Please try again shortly." },
      { status: 500 }
    );
  }

  return Response.json({ success: true, saved, notificationSent });
});
