import { finderObjectives, finderRoles } from "@/data/solutionFinder";
import { hashOtp } from "./catalogueDownload";
import { istTime, lastFailure, reasonFrom, reportFormProblem, sendAlerts, sendKeptEmails } from "./formAlerts";
import { PRACTICE_HEADER } from "./formPractice";
import { ALERT_RECIPIENTS } from "./formRecipients";
import { FORM_LABELS, REQUIRED_FIELDS } from "./formTypes";
import { checkMailServer, sendOfficeEmail } from "./mailer";
import { getDb } from "./mongodb";

// Looks after the forms on the live server, without waiting for a visitor to
// meet a problem: every few minutes it checks the database and the mail server,
// sends the emails that could not be sent earlier, and once a day it tries
// every form and emails a report. Started by src/instrumentation.js. The check
// from outside, for when the whole site is down: .github/workflows/form-check.yml.

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const TICK = 3 * MINUTE;
const CHECK_AFTER = { working: 14 * MINUTE, failing: 2 * MINUTE };
const SECOND_LOOK_MS = 15_000;
const REPORT_HOUR = 9; // India time

// Shared by the form watch and /api/form-health, which are bundled separately.
const state = (globalThis._formWatch ??= {
  checkedAt: 0,
  failing: {}, // "database" | "email" | "settings" -> the reason
  since: {}, // the same names -> when it stopped working
  running: null,
  reportedOn: "",
  started: false,
});

const attempt = async (failing, name, check) => {
  try {
    await check();
  } catch (error) {
    failing[name] = error;
  }
};

async function look() {
  const failing = {};
  await Promise.all([
    // Signs a code the way a catalogue download does, which fails without a usable key.
    attempt(failing, "settings", () => hashOtp({ otp: "000000", requestId: "check", email: "check" })),
    // Writes, because a full database still answers but saves nothing.
    attempt(failing, "database", async () => {
      const db = await getDb();
      await db.collection("formWatch").updateOne({ _id: "check" }, { $set: { at: new Date() } }, { upsert: true });
    }),
    attempt(failing, "email", checkMailServer),
  ]);
  return failing;
}

async function check() {
  let failing = await look();
  // One lost connection is not an outage.
  if (Object.keys(failing).length) {
    await new Promise((resolve) => setTimeout(resolve, SECOND_LOOK_MS));
    failing = await look();
  }
  state.failing = failing;
  state.checkedAt = Date.now();
}

/** Whether the forms can save and email right now: { failing: ["email"], checkedAt }. */
export async function formHealth() {
  const age = Date.now() - state.checkedAt;
  const isOld = age > (Object.keys(state.failing).length ? CHECK_AFTER.failing : CHECK_AFTER.working);
  // A visitor's form failed since the last look: look again now.
  if (isOld || lastFailure() > state.checkedAt) {
    state.running ??= check().finally(() => {
      state.running = null;
    });
    await state.running;
  }
  return { failing: Object.keys(state.failing), checkedAt: new Date(state.checkedAt) };
}

const PART_NAMES = { database: "The database", email: "The mail server", settings: "The settings" };

/** Emails when the database or the mail server stops working, and when it works again. */
async function tellChanges() {
  for (const [name, error] of Object.entries(state.failing)) {
    if (state.since[name]) continue;
    state.since[name] = new Date();
    reportFormProblem({
      form: `${PART_NAMES[name]} behind all forms`,
      step: "check",
      error,
      note:
        name === "email"
          ? "Enquiries are still saved. Their emails go out by themselves once the mail server works again."
          : name === "database"
            ? "Enquiries still reach the team by email, but they are not saved, and catalogue downloads do not work."
            : "",
    });
  }

  const working = Object.keys(state.since).filter((name) => !state.failing[name]);
  if (!working.length || state.failing.email) return;
  await sendAlerts({ all: true });
  const sent = await sendKeptEmails().catch(() => 0);
  await sendOfficeEmail({
    subject: "[Website alert] Working again: the forms on inkarp.co.in",
    parts: [
      ...working.map((name) => `${PART_NAMES[name]} works again. It was not working from ${istTime(state.since[name])}.`),
      sent ? `${sent} emails that were kept meanwhile have now been sent.` : "No emails were waiting to be sent.",
    ],
  });
  for (const name of working) delete state.since[name];
}

// What the daily practice runs fill in. A required field that isn't here gets
// "Form check", so a new field on a form needs nothing here unless it has rules
// of its own.
const SAMPLE = {
  email: ALERT_RECIPIENTS[0],
  phone: "9876543210",
  contact: "9876543210",
  contactNumber: "9876543210",
  mobileNumber: "9876543210",
  gstNumber: "27AAPFU0939F1ZV",
  purchaseDate: "2026-01-01",
};
const sample = (names) => Object.fromEntries(names.map((name) => [name, SAMPLE[name] ?? "Form check"]));

function practiceForms() {
  const json = (body) => ({ headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  const application = new FormData();
  for (const [key, value] of Object.entries(sample(["name", "email", "phone", "role", "location", "department"]))) {
    application.append(key, value);
  }
  application.append("resume", new File(["Form check"], "form-check.pdf", { type: "application/pdf" }));

  return [
    ...Object.entries(FORM_LABELS).map(([formType, form]) => ({
      form,
      url: "/api/forms",
      ...json({ formType, ...sample(REQUIRED_FIELDS[formType] ?? []), items: [{ name: "Form check" }] }),
    })),
    { form: "Career application", url: "/api/careers/submit", body: application },
    {
      form: "Catalogue download",
      url: "/api/catalogue/request-otp",
      ...json(
        sample([
          "firstName", "designation", "department", "companyName", "productName",
          "industry", "state", "city", "email", "contact",
        ])
      ),
    },
    {
      form: "Solution Finder",
      url: "/api/solution-finder",
      ...json({
        contactEmail: SAMPLE.email,
        answers: {
          institution: { name: "Form check" },
          role: finderRoles[0].value,
          objective: finderObjectives[0].value,
          challenges: [],
        },
      }),
    },
  ];
}

/** Sends every form once as a practice run. Returns the ones that did not work. */
async function tryEveryForm() {
  const failed = [];
  const forms = practiceForms();
  for (const { form, url, headers, body } of forms) {
    try {
      const response = await fetch(`http://127.0.0.1:${process.env.PORT || 3000}${url}`, {
        method: "POST",
        headers: { ...headers, [PRACTICE_HEADER]: "daily" },
        body,
        signal: AbortSignal.timeout(30_000),
      });
      const answer = await response.json().catch(() => ({}));
      const problems = answer.practice?.problems ?? [];
      if (!response.ok || !answer.success) failed.push([form, answer.message || `The website answered ${response.status}.`]);
      else if (problems.length) failed.push([form, `Did not work: ${problems.join(", ")}.`]);
      else if (!answer.practice?.emails) failed.push([form, "No email was written for the team."]);
    } catch (error) {
      failed.push([form, reasonFrom(error)]);
    }
  }
  return { tried: forms.length, failed };
}

const COUNTED = [
  { collection: "formSubmissions", date: "submittedAt" },
  { collection: "careerApplications", date: "submittedAt", form: "Career application" },
  { collection: "catalogueDownloads", date: "verifiedAt", form: "Catalogue download" },
  { collection: "solutionFinderSessions", date: "createdAt", form: "Solution Finder" },
];
// Always in the report, so a form that has gone quiet is seen.
const MAIN_FORMS = [
  FORM_LABELS.contact, FORM_LABELS["demo-booking"], FORM_LABELS["quote-basket"], FORM_LABELS.service,
  FORM_LABELS.webinar, "Career application", "Catalogue download", "Solution Finder",
];

async function countEnquiries(db) {
  const now = Date.now();
  const forms = new Map(MAIN_FORMS.map((form) => [form, { day: 0, week: 0, last: null }]));
  for (const { collection, date, form } of COUNTED) {
    const records = await db
      .collection(collection)
      .find({ [date]: { $gte: new Date(now - 7 * DAY) } }, { projection: { [date]: 1, formLabel: 1 } })
      .toArray();
    for (const record of records) {
      const name = form ?? record.formLabel ?? "Other";
      const count = forms.get(name) ?? { day: 0, week: 0, last: null };
      count.week += 1;
      if (now - record[date] < DAY) count.day += 1;
      if (!count.last || record[date] > count.last) count.last = record[date];
      forms.set(name, count);
    }
  }
  return [...forms].sort(([, a], [, b]) => b.day - a.day || b.week - a.week);
}

async function writeReport() {
  const { tried, failed } = await tryEveryForm();
  const parts = [];
  let enquiries = null;
  let waiting = 0;
  let problems = [];

  try {
    const db = await getDb();
    enquiries = await countEnquiries(db);
    waiting = (await db.collection("undeliveredEmails").find({}, { projection: { _id: 1 } }).toArray()).length;
    problems = await db.collection("formProblems").find({ at: { $gte: new Date(Date.now() - DAY) } }).toArray();
  } catch (error) {
    parts.push(`The number of enquiries could not be read from the database: ${reasonFrom(error)}`);
  }
  const today = enquiries?.reduce((sum, [, { day }]) => sum + day, 0);

  parts.unshift(
    failed.length
      ? `${failed.length} of ${tried} forms did not pass today's test. Please have them looked at.`
      : `All ${tried} forms were tried just now and work: they save, and they write their emails. This email itself shows that the mail server works.`
  );
  if (failed.length) parts.push({ title: "Not working", rows: failed });
  if (today === 0) {
    parts.push("No enquiry came in during the last 24 hours. The tests pass, so this may just be a quiet day; if it goes on, send one form yourself to be sure.");
  }
  if (waiting) parts.push(`${waiting} emails are still waiting to be sent. They are tried again every few minutes.`);
  if (enquiries) {
    parts.push({
      title: "Enquiries received",
      head: ["Form", "Last 24 hours", "Last 7 days", "Latest"],
      rows: enquiries.map(([form, { day, week, last }]) => [form, day, week, last ? istTime(last) : "None in 7 days"]),
    });
  }
  if (problems.length) {
    const counts = new Map();
    for (const { form, reason } of problems) {
      const key = JSON.stringify([form, reason]);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    parts.push({
      title: "Problems in the last 24 hours",
      head: ["Form", "Reason", "Times"],
      rows: [...counts].map(([key, times]) => [...JSON.parse(key), times]),
    });
  }

  let result = `all working, ${today} enquiries in 24 hours`;
  if (failed.length) result = `${failed.length} NOT WORKING`;
  else if (today === undefined) result = "working, but the database did not answer";
  else if (today === 0) result = "all working, but no enquiries in 24 hours";
  else if (today === 1) result = "all working, 1 enquiry in 24 hours";
  return { subject: `[Website daily report] Forms: ${result}`, parts };
}

/** One report a day, at 9:00 or as soon after as the site runs. */
async function sendDailyReport() {
  const now = new Date();
  const [date, hour] = now
    .toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" })
    .split(" ")
    .map((part, index) => (index ? Number(part.slice(0, 2)) : part));
  if (hour < REPORT_HOUR || state.reportedOn === date || state.failing.email) return;

  // The database remembers it too, so a restart doesn't send a second one.
  const sent = { _id: `report ${date}`, at: now };
  const log = await getDb().then((db) => db.collection("formWatch")).catch(() => null);
  try {
    await log?.insertOne(sent);
  } catch (error) {
    if (error.code === 11000) {
      state.reportedOn = date;
      return;
    }
  }
  try {
    await sendOfficeEmail(await writeReport());
    state.reportedOn = date;
  } catch (error) {
    await log?.deleteOne({ _id: sent._id }).catch(() => {});
    throw error;
  }
}

async function tick() {
  await formHealth();
  await tellChanges();
  if (state.failing.email) return;
  await sendAlerts();
  if (!state.failing.database) await sendKeptEmails();
  await sendDailyReport();
}

/** Starts the checks. Only for the live server. */
export function startFormWatch() {
  if (state.started) return;
  state.started = true;
  const run = async () => {
    try {
      await tick();
    } catch (error) {
      console.error("[form watch]", reasonFrom(error));
    }
    setTimeout(run, TICK).unref();
  };
  // Once the site is up and has answered its first visitors.
  setTimeout(run, 30_000).unref();
}
