// The forms that post to /api/forms: their names in emails, and the fields each
// one must have. The form checks (formWatch.js) read the same lists, so a new
// form or field is checked without being added anywhere else.
import { CHATBOT_ENQUIRY_TYPES, CHATBOT_FIELDS, CHATBOT_WORKFLOW_LEAD_FIELDS } from "@/data/chatbotConfig";
import { PRODUCT_ENQUIRY_FIELDS, QUOTE_REQUEST_FIELDS } from "@/lib/formValidation";

// Product-page "pick something, then send it to Inkarp" tools. They all
// share the same required fields (name/email/configuration), so they're
// declared together rather than repeated across the maps below. Who gets each
// form's email is in src/lib/formRecipients.js.
const PRODUCT_TOOL_LABELS = {
  "setup-configurator": "Setup configurator submission",
  "scenario-picker": "Scenario planner submission",
  "readiness-checklist": "Installation readiness checklist",
  "workflow-score": "Workflow score submission",
  "suitability-check": "Suitability checker submission",
  "fit-quiz": "Fit quiz submission",
  "config-wizard": "Configuration wizard submission",
  "roi-calculator": "ROI calculator submission",
  "solvent-calculator": "Solvent recovery calculator submission",
  "metric-calculator": "Product calculator submission",
};

// The enquiry forms inside Ask Dexter. Their fields are listed once, in
// chatbotConfig.js, so the chat and this check always ask for the same ones.
const requiredNames = (fields) => fields.filter((field) => field.required).map((field) => field.name);
const CHAT_REQUIRED_FIELDS = {
  ...Object.fromEntries(
    CHATBOT_ENQUIRY_TYPES.map(({ category, formType }) => [formType, requiredNames(CHATBOT_FIELDS[category])])
  ),
  "chat-finder": requiredNames(CHATBOT_WORKFLOW_LEAD_FIELDS),
};

export const FORM_LABELS = {
  contact: "Contact form",
  service: "Service & installation request",
  "demo-booking": "Product quote request",
  "quote-basket": "Multi-product quote request",
  webinar: "Webinar registration",
  catalyst: "CATALYSTCue physical copy request",
  feedback: "Product profile feedback",
  "blog-comment": "Blog comment",
  "product-search-no-results": "Product search no-result request",
  "chat-product": "Chat product enquiry",
  "chat-service": "Chat service request",
  "chat-quote": "Chat quote request",
  "chat-expert": "Chat talk-to-expert request",
  "chat-finder": "Chat product finder enquiry",
  ...PRODUCT_TOOL_LABELS,
};

export const REQUIRED_FIELDS = {
  contact: ["name", "email", "phone", "inquiryType", "state", "city", "jobTitle", "department"],
  service: [
    "customerName", "companyName", "designation", "department", "contactNumber", "email",
    "country", "state", "city", "instrumentName", "selectedModel", "serialNumber",
    "purchaseDate",
  ],
  webinar: ["name", "email", "contact", "companyName", "department", "designation", "country", "state", "city"],
  catalyst: ["name", "email", "institutionName", "mobileNumber"],
  feedback: ["name", "email", "interests"],
  "blog-comment": ["name", "email", "message"],
  "product-search-no-results": ["searchQuery", "name", "email", "phone"],
  ...Object.fromEntries(
    Object.keys(PRODUCT_TOOL_LABELS).map((formType) => [formType, ["name", "email", "configuration"]])
  ),
  ...CHAT_REQUIRED_FIELDS,
  // The product enquiry form collects a full set of buyer details.
  "demo-booking": PRODUCT_ENQUIRY_FIELDS,
  // Items are validated separately against the live catalogue.
  "quote-basket": QUOTE_REQUEST_FIELDS,
};
