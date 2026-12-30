// Sends a form, and tells the team when it does not go through
// (/api/form-problem emails them). Used exactly like fetch(). Every form on the
// site sends with this, so a broken form is known after the first visitor
// instead of when somebody notices the silence.

// A visitor often just presses the button again. Only what still has not gone
// through after this long is reported.
const WAIT_MS = 30_000;
const RETRY_MS = 60_000;
const MAX_TRIES = 5;
// A form that stops waiting for the server (Careers, 45 s) had no answer. One
// that stops sooner was closed by the visitor.
const GAVE_UP_MS = 30_000;

const DETAILS = [
  "name", "firstName", "lastName", "customerName", "email", "contactEmail", "phone", "contact",
  "contactNumber", "mobileNumber", "company", "companyName", "institutionName", "city", "role",
  "inquiryType", "instrumentName", "productName", "message",
];

const unsent = new Map();
let leaving = false;

function fieldsOf(body) {
  if (body instanceof FormData) return Object.fromEntries(body);
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

// What went wrong, or "" when nothing on the website did.
async function problemIn(response) {
  const answer = await response.json().catch(() => null);
  if (response.ok && answer?.success) return "";
  if (response.status === 429) return "";
  // The server knows about its own failures and has already told the team.
  if (response.status >= 500 && answer) return "";
  if (response.status === 400 || response.status === 409) {
    // Something the visitor typed. A missing field is different: the form had
    // let it through, so the form and the server no longer agree.
    const typed = Object.values(answer?.errors ?? {}).join(" ") || answer?.message || "";
    if (typed && !/required|^Complete:|^Invalid /i.test(typed)) return "";
  }
  return `The website answered ${response.status}${answer?.message ? `: ${answer.message}` : " without a proper reply."}`;
}

function describe(address, fields, problem) {
  return {
    address,
    formType: fields.formType,
    problem,
    page: window.location.href,
    visitor: Object.fromEntries(DETAILS.filter((key) => typeof fields[key] === "string").map((key) => [key, fields[key]])),
  };
}

function report(key, tries = 1) {
  const entry = unsent.get(key);
  if (!entry) return;
  fetch("/api/form-problem", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry.details),
    keepalive: true,
  }).then(
    () => unsent.delete(key),
    // The visitor's own connection may be down; it often comes back.
    () => {
      if (tries < MAX_TRIES) entry.timer = window.setTimeout(() => report(key, tries + 1), RETRY_MS);
    }
  );
}

function settle(key, details) {
  window.clearTimeout(unsent.get(key)?.timer);
  unsent.delete(key);
  if (details && !leaving) unsent.set(key, { details, timer: window.setTimeout(() => report(key), WAIT_MS) });
}

if (typeof window !== "undefined") {
  // Leaving with something still unsent: say so now.
  window.addEventListener("pagehide", () => {
    leaving = true;
    for (const { details } of unsent.values()) {
      navigator.sendBeacon?.("/api/form-problem", new Blob([JSON.stringify(details)], { type: "application/json" }));
    }
    unsent.clear();
  });
  window.addEventListener("pageshow", () => {
    leaving = false;
  });
}

export async function postForm(address, options) {
  const started = Date.now();
  const fields = fieldsOf(options.body);
  const key = `${address} ${fields.formType ?? ""}`;
  let response;
  try {
    response = await fetch(address, options);
  } catch (error) {
    if (error?.name !== "AbortError" || Date.now() - started > GAVE_UP_MS) {
      settle(
        key,
        describe(address, fields, "No answer from the website. Often this is the visitor's own internet connection; if several come in, the site itself does not answer.")
      );
    }
    throw error;
  }
  problemIn(response.clone()).then((problem) => settle(key, problem ? describe(address, fields, problem) : null));
  return response;
}
