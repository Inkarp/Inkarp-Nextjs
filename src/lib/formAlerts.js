import { practiceRun } from "./formPractice";
import { sendFormNotification, sendOfficeEmail, sendUserAcknowledgement } from "./mailer";
import { getDb } from "./mongodb";

// When a form does not work, the people in ALERT_RECIPIENTS (formRecipients.js)
// are emailed at once, with what failed, why, and the visitor's details, so the
// enquiry can still be answered. An email that could not be sent is kept in
// `undeliveredEmails` and sent once the mail server works again (formWatch.js).

const MINUTE = 60_000;
// The first problem of a kind is emailed at once. More of the same kind are
// gathered for this long, so an outage doesn't send hundreds of emails.
const GATHER_MS = { browser: 15 * MINUTE, other: 60 * MINUTE };
const MAX_WAITING = 200;
// At one try every few minutes, this is about a day.
const MAX_TRIES = 400;

// Shared by every route and the form watch, which are bundled separately.
const state = (globalThis._formAlerts ??= {
  waiting: [], // problems not emailed yet
  lastSent: new Map(), // kind of problem -> when it was last emailed
  unsaved: [], // emails to send later while the database is down too
  sending: false,
  failedAt: 0, // when the server last failed to save or email something
});

const WHAT_FAILED = {
  database: "The enquiry could not be saved in the database.",
  "team email": "The email to the team could not be sent.",
  "team address": "The mail server refused some of the team's addresses. The others got the email.",
  "thank-you email": "The thank-you email to the visitor could not be sent.",
  "code email": "The verification code could not be sent, so the visitor could not download the catalogue.",
  "report email": "The visitor asked for the report by email and it could not be sent.",
  browser: "A visitor pressed the submit button and the form did not go through.",
  check: "The regular check of the website found this before any visitor did.",
};

const DETAIL_LABELS = {
  name: "Name",
  firstName: "First name",
  lastName: "Last name",
  customerName: "Name",
  email: "Email",
  contactEmail: "Email",
  phone: "Phone",
  contact: "Phone",
  contactNumber: "Phone",
  mobileNumber: "Phone",
  company: "Company",
  companyName: "Company",
  institutionName: "Institution",
  institution: "Institution",
  city: "City",
  role: "Role",
  inquiryType: "Department asked for",
  instrumentName: "Instrument",
  productName: "Product",
  products: "Products",
  message: "Message",
};

/** The fields someone needs to get back to a visitor, from whatever a form sent. */
export function visitorDetails(fields) {
  const details = {};
  for (const key of Object.keys(DETAIL_LABELS)) {
    const value = fields?.[key];
    if (typeof value === "string" && value.trim()) details[key] = value.trim().slice(0, 1000);
  }
  return details;
}

export function istTime(date) {
  return new Date(date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
}

/** The technical reason, without any password or login that an error may quote. */
export function reasonFrom(error) {
  let reason = String(error?.message ?? error ?? "Unknown error").replace(/\/\/[^@\s/]+@/g, "//***@");
  if (process.env.SMTP_PASS) reason = reason.replaceAll(process.env.SMTP_PASS, "***");
  return reason.slice(0, 400);
}

// What a browser saw, by the number the website answered with.
const LIKELY_BY_ANSWER = {
  400: "The form and the server do not ask for the same fields. Usually this comes from a recent change to the form.",
  404: "The address the form sends to is not on the server. Usually this comes from a recent change or an unfinished deploy.",
  413: "The attached file is bigger than the web server accepts.",
  502: "The website's program was not running at that moment: a restart, a deploy, or it stopped.",
  504: "The website took too long to answer.",
};

function likelyCause(error) {
  const { code = "", name = "", message = String(error ?? "") } = error ?? {};
  const answered = LIKELY_BY_ANSWER[message.match(/^The website answered (\d{3})/)?.[1]];
  if (answered) return answered;
  if (/(is|are) not set|CATALOGUE_DOWNLOAD_SECRET/.test(message)) {
    return "A setting is missing on the server. Check the ENV_FILE secret in GitHub, then deploy again.";
  }
  if (/space quota|disk/i.test(message)) return "The database storage is full. Free some space or move to a bigger plan.";
  if (/^Mongo/.test(name)) {
    return /auth/i.test(message)
      ? "The database refused the login: its password was probably changed. Put the new address in MONGODB_URI (ENV_FILE secret in GitHub) and deploy again."
      : "The database did not answer. Check that it is running and that it accepts connections from the website's server.";
  }
  if (code === "EAUTH") {
    return "The mail server refused the login: the mailbox password was probably changed. Put the new one in SMTP_PASS (ENV_FILE secret in GitHub) and deploy again.";
  }
  if (code === "EENVELOPE" || code === "EMESSAGE") {
    return "The mail server refused the email: a wrong or closed address on the list, or the mailbox's daily sending limit.";
  }
  if (/^E(CONNECTION|SOCKET|TIMEDOUT|DNS|CONNREFUSED|CONNRESET|NOTFOUND|TLS)/.test(code)) {
    return "The mail server did not answer. It may be down, or the website's server cannot reach it.";
  }
  return "";
}

/**
 * Notes that a form did not work and emails the people who look after the site.
 * Never waits for the email and never throws, so the visitor is not held up.
 * @param step a key of WHAT_FAILED
 * @param note what this means for the enquiry, when there is something to add
 */
export function reportFormProblem({ form, step, error, visitor, note = "", page = "" }) {
  console.error(`[${form}] ${step}:`, reasonFrom(error));

  const run = practiceRun();
  if (run) {
    run.problems.push(step);
    return;
  }
  // A form tried out on a developer's computer is no reason to alert anyone.
  if (process.env.NODE_ENV !== "production") return;

  const problem = {
    form,
    step,
    reason: reasonFrom(error),
    cause: likelyCause(error),
    kind: step === "browser" ? "browser" : String(error?.code || error?.name || "other"),
    visitor: visitorDetails(visitor),
    note,
    page,
    at: new Date(),
  };
  if (step !== "browser" && step !== "check") state.failedAt = Date.now();
  state.waiting.push(problem);
  if (state.waiting.length > MAX_WAITING) state.waiting.shift();

  // For the daily report. No visitor details here.
  getDb()
    .then((db) => db.collection("formProblems").insertOne({ form, step, reason: problem.reason, at: problem.at }))
    .catch(() => {});
  sendAlerts();
}

/** When the server last failed to save or email something, as a time in ms. */
export function lastFailure() {
  return state.failedAt;
}

function isDue({ kind }) {
  return Date.now() - (state.lastSent.get(kind) ?? 0) > (GATHER_MS[kind] ?? GATHER_MS.other);
}

function alertParts(problems) {
  return problems.flatMap((problem) => [
    {
      title: problem.form,
      rows: [
        ["What happened", WHAT_FAILED[problem.step] ?? problem.step],
        ["When", istTime(problem.at)],
        ["Reason", problem.reason],
        ["Most likely", problem.cause],
        ["The enquiry", problem.note],
        ["Page", problem.page],
        ...Object.entries(problem.visitor).map(([key, value]) => [`Visitor: ${DETAIL_LABELS[key]}`, value]),
      ].filter(([, value]) => value),
    },
  ]);
}

/**
 * Emails the problems that are waiting, unless the same kind was emailed a
 * short while ago. `all` sends them regardless.
 */
export async function sendAlerts({ all = false } = {}) {
  if (state.sending || !state.waiting.some((problem) => all || isDue(problem))) return;
  state.sending = true;
  const problems = state.waiting.splice(0);
  let sent = false;
  try {
    const forms = [...new Set(problems.map((problem) => problem.form))];
    await sendOfficeEmail({
      subject: `[Website alert] ${forms.length > 1 ? `${forms.length} forms are` : `${forms[0]}:`} not working properly`,
      parts: [
        problems.length > 1
          ? `${problems.length} problems with the forms on inkarp.co.in, newest last.`
          : "There was a problem with a form on inkarp.co.in.",
        ...alertParts(problems),
        "If the same thing happens again within the hour, it comes in one email together. The daily report at 9:00 shows whether it is solved.",
      ],
    });
    sent = true;
    for (const { kind } of problems) state.lastSent.set(kind, Date.now());
  } catch (error) {
    // Most often the mail server itself is what is down. formWatch.js tries again.
    console.error("[form alerts] could not send the alert:", reasonFrom(error));
    state.waiting.unshift(...problems);
  } finally {
    state.sending = false;
  }
  // Something of another kind may have come in meanwhile.
  if (sent) await sendAlerts();
}

const SEND = { team: sendFormNotification, visitor: sendUserAcknowledgement };

/** Keeps an email that could not be sent. True when it is safe in the database. */
async function keepForLater(entry) {
  try {
    const db = await getDb();
    await db.collection("undeliveredEmails").insertOne(entry);
    return true;
  } catch {
    if (state.unsaved.length < MAX_WAITING) state.unsaved.push(entry);
    return false;
  }
}

/** Emails a form's details to the team. False when that failed; the email is then kept and sent later. */
export async function notifyTeam(form, mail) {
  try {
    const { rejected = [] } = (await sendFormNotification(mail)) ?? {};
    if (rejected.length) {
      const refused = new Error(`Refused: ${rejected.join(", ")}`);
      refused.code = "EENVELOPE";
      reportFormProblem({ form, step: "team address", error: refused });
    }
    return true;
  } catch (error) {
    const kept = practiceRun() ? false : await keepForLater({ to: "team", form, mail, tries: 0, at: new Date() });
    reportFormProblem({
      form,
      step: "team email",
      error,
      visitor: mail.fields,
      note: kept
        ? "It is kept in the database. The email goes to the team by itself as soon as the mail server works again."
        : "It could not be kept in the database either. Please contact the visitor with the details below.",
    });
    return false;
  }
}

/** Sends the visitor their thank-you email. */
export async function thankVisitor(form, mail) {
  try {
    await sendUserAcknowledgement(mail);
  } catch (error) {
    // The address the visitor typed is wrong: nothing on the website is broken.
    if (error.code === "EENVELOPE") {
      console.error(`[${form}] thank-you email refused:`, reasonFrom(error));
      return;
    }
    if (!practiceRun()) await keepForLater({ to: "visitor", form, mail, tries: 0, at: new Date() });
    // Already told: the email to the team about the same enquiry failed too.
    const known = ({ step, visitor }) => step === "team email" && visitor.email === mail.to;
    if (state.waiting.some(known)) return;
    reportFormProblem({ form, step: "thank-you email", error, visitor: { email: mail.to, name: mail.name } });
  }
}

async function sendKept({ to, mail, at }) {
  if (to !== "team") return SEND[to](mail);
  return SEND.team({
    ...mail,
    fields: { sentLate: `The mail server was not working when this came in on ${istTime(at)}.`, ...mail.fields },
  });
}

/** Sends the emails that could not be sent earlier. Returns how many went out. */
export async function sendKeptEmails() {
  let sent = 0;

  for (const entry of state.unsaved.splice(0)) {
    try {
      await sendKept(entry);
      sent += 1;
    } catch {
      state.unsaved.push(entry);
    }
  }

  const db = await getDb();
  const kept = db.collection("undeliveredEmails");
  const entries = await kept
    .find({ tries: { $lt: MAX_TRIES } }, { promoteBuffers: true })
    .sort({ at: 1 })
    .limit(20)
    .toArray();
  for (const entry of entries) {
    try {
      await sendKept(entry);
    } catch (error) {
      console.error(`[${entry.form}] a kept email still can't be sent:`, reasonFrom(error));
      const wrongAddress = entry.to === "visitor" && error.code === "EENVELOPE";
      if (wrongAddress) await kept.deleteOne({ _id: entry._id });
      else await kept.updateOne({ _id: entry._id }, { $inc: { tries: 1 } });
      continue;
    }
    await kept.deleteOne({ _id: entry._id });
    sent += 1;
  }
  return sent;
}
