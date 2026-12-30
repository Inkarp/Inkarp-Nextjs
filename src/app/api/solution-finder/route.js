import { getDb } from "@/lib/mongodb";
import { createRateLimiter, tooManySubmissions } from "@/lib/rateLimit";
import { ensureInstitutionSeeds } from "@/lib/institutionStore";
import { isFinderOption } from "@/lib/finderOptionStore";
import { cacheFinderSession } from "@/lib/finderSessionFallback";
import { recipientsFor } from "@/lib/formRecipients";
import { sendFormNotification } from "@/lib/mailer";
import { normalizeTracking } from "@/lib/serverTracking";
import {
  createFinderSessionId,
  FINDER_VERSION,
  finderLabels,
  findSeedInstitutionByName,
  institutionIndustrySlug,
  normalizeFinderText,
  recommendFinderProducts,
  sanitizeFinderAnswers,
  validateFinderAnswers,
  visitorInstitution,
} from "@/lib/solutionFinder";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Which site-wide prompt started the session, so completions can be compared
// per placement. The full wizard page sends none.
const FINDER_PLACEMENTS = new Set(["stripe", "stripe-compact", "launcher", "product-page"]);

// Visitors pick a suggested name or type their own. A typed name that we know
// ("IIT Bombay") gets our record, with its city and sector; any other name is
// taken exactly as typed, so nobody is stopped for not being on the list.
async function resolveInstitution(db, { id, name }) {
  const institutions = db.collection("institutions");
  const projection = { projection: { _id: 0 } };
  if (id) {
    const picked = await institutions.findOne({ id, status: "approved" }, projection);
    if (picked?.name === name) return picked;
  }
  const exact = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
  const normalizedName = normalizeFinderText(name);
  const known = await institutions.findOne(
    {
      status: "approved",
      $or: [{ name: exact }, { aliases: exact }, ...(normalizedName ? [{ normalizedName }] : [])],
    },
    projection
  );
  return known ?? knownOffline(name);
}

function knownOffline(name) {
  return findSeedInstitutionByName(name) ?? visitorInstitution(name);
}

// A typed name is suggested to later visitors (searchInstitutions). To take one
// off the suggestions, change its status here to anything but "pending": it
// stays off, however often it is typed again.
async function noteTypedInstitution(db, { name, normalizedName }, now) {
  await db.collection("institutionRequests").updateOne(
    { normalizedName },
    {
      $setOnInsert: { name, normalizedName, status: "pending", createdAt: now },
      $set: { lastUsedAt: now },
      $inc: { submissionCount: 1 },
    },
    { upsert: true }
  );
}

// Best-effort: a lead should never be lost over a flaky SMTP connection, so
// this is always called from inside its own try/catch at the call site.
async function notifyFinderLead(session, tracking) {
  await sendFormNotification({
    subject: `New Solution Finder lead: ${session.institution.name}`,
    fields: {
      sessionId: session.sessionId,
      institution: session.institution.name,
      city: session.institution.city,
      state: session.institution.state,
      role: session.labels.role,
      industry: session.labels.industry,
      objective: session.labels.objective,
      challenges: session.labels.challenges.join(", "),
      automation: session.labels.automation,
      timeline: session.labels.timeline,
      notes: session.answers.notes,
      contactEmail: session.contactEmail,
      sourcePage: session.sourcePage,
      placement: session.sourcePlacement || "wizard",
      resultUrl: session.resultUrl,
    },
    replyTo: session.contactEmail,
    to: recipientsFor("solution-finder"),
    tracking,
  });
}

const isRateLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 6 });

export async function POST(request) {
  if (isRateLimited(request)) return tooManySubmissions();
  const body = await request.json().catch(() => null);
  const contactEmail = typeof body?.contactEmail === "string"
    ? body.contactEmail.trim().toLowerCase().slice(0, 254)
    : "";
  // Every finder report is a lead, so an email is required, not optional.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return Response.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
  }
  // The same 16-field visitor/campaign tracking every form stores. It goes on
  // the private lead and event records and the sales email, never on the
  // session, which the shareable results page sends to the browser.
  const tracking = normalizeTracking(body, request);
  const sourcePlacement = FINDER_PLACEMENTS.has(body?.placement) ? body.placement : null;
  const answers = sanitizeFinderAnswers(body?.answers);
  const missing = validateFinderAnswers(answers);
  if (missing.length) {
    return Response.json(
      { success: false, message: `Complete: ${missing.join(", ")}.` },
      { status: 400 }
    );
  }

  let session;
  try {
    const db = await getDb();
    await ensureInstitutionSeeds(db);
    const [validRole, validObjective] = await Promise.all([
      isFinderOption(db, "role", answers.role),
      isFinderOption(db, "objective", answers.objective),
    ]);
    if (!validRole || !validObjective) {
      return Response.json({ success: false, message: "Select or add valid role and interest options." }, { status: 400 });
    }
    const institution = await resolveInstitution(db, answers.institution);

    // Use an institution's known sector as a helpful default, never as an
    // override: multidisciplinary institutions can legitimately choose another.
    // Unknown stays blank; the ranking then goes by the interest and role.
    if (!answers.industry) answers.industry = institutionIndustrySlug(institution);
    const recommendations = recommendFinderProducts(answers);
    const sessionId = createFinderSessionId();
    const now = new Date();
    session = {
      sessionId,
      version: FINDER_VERSION,
      status: "completed",
      answers,
      labels: finderLabels(answers),
      institution: {
        id: institution.id,
        name: institution.name,
        industry: institution.industry ?? "",
        city: institution.city ?? "",
        state: institution.state ?? "",
      },
      recommendations,
      sourcePage: typeof body?.sourcePage === "string" ? body.sourcePage.slice(0, 180) : "/solution-finder",
      sourcePlacement,
      resultUrl: `/solution-finder/results/${sessionId}`,
      recommendationVersion: FINDER_VERSION,
      contactEmail,
      createdAt: now,
      updatedAt: now,
    };

    await db.collection("solutionFinderSessions").insertOne(session);
    await db.collection("solutionFinderLeads").updateOne(
      { email: contactEmail },
      {
        $set: {
          email: contactEmail,
          institutionId: institution.id,
          institutionName: institution.name,
          role: answers.role,
          objective: answers.objective,
          industry: answers.industry,
          latestSessionId: sessionId,
          sourcePage: session.sourcePage,
          tracking,
          updatedAt: now,
        },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    );
    await db.collection("finderEvents").insertOne({
      sessionId,
      event: "finder_completed",
      institutionId: institution.id,
      industry: answers.industry,
      objective: answers.objective,
      sourcePage: session.sourcePage,
      sourcePlacement,
      tracking,
      createdAt: now,
    });

    if (institution.typed) {
      await noteTypedInstitution(db, institution, now).catch((error) => {
        console.error("[solution-finder] failed to note a typed organisation:", error.message);
      });
    }

    try {
      await notifyFinderLead(session, tracking);
    } catch (error) {
      console.error("[solution-finder] failed to send lead notification email:", error.message);
    }

    return Response.json({ success: true, sessionId, resultUrl: session.resultUrl });
  } catch (error) {
    console.error("[solution-finder] failed:", error.message);
    // The recommendation engine is local and can still produce a useful
    // report during a temporary database outage.
    const institution = knownOffline(answers.institution.name);

    if (!answers.industry) answers.industry = institutionIndustrySlug(institution);
    const sessionId = createFinderSessionId();
    const now = new Date();
    session = {
      sessionId,
      version: FINDER_VERSION,
      status: "completed",
      answers,
      labels: finderLabels(answers),
      institution: {
        id: institution.id,
        name: institution.name,
        industry: institution.industry ?? "",
        city: institution.city ?? "",
        state: institution.state ?? "",
      },
      recommendations: recommendFinderProducts(answers),
      sourcePage: typeof body?.sourcePage === "string" ? body.sourcePage.slice(0, 180) : "/solution-finder",
      sourcePlacement,
      resultUrl: `/solution-finder/results/${sessionId}`,
      recommendationVersion: FINDER_VERSION,
      contactEmail,
      temporary: true,
      createdAt: now,
      updatedAt: now,
    };
    cacheFinderSession(session);

    try {
      await notifyFinderLead(session, tracking);
    } catch (notifyError) {
      console.error("[solution-finder] failed to send lead notification email:", notifyError.message);
    }

    return Response.json({ success: true, temporary: true, sessionId, resultUrl: session.resultUrl });
  }
}
