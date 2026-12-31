import {
  finderChallenges,
  finderIndustries,
  finderObjectives,
  finderRoles,
  finderTimelines,
} from "@/data/solutionFinder";
import { normalizeFinderText } from "@/lib/solutionFinder";

const optionSeeds = {
  role: finderRoles,
  industry: finderIndustries,
  objective: finderObjectives,
  challenge: finderChallenges,
  timeline: finderTimelines,
  automation: [
    { value: "no-preference", label: "No preference" },
    { value: "manual", label: "Manual" },
    { value: "semi-automated", label: "Semi-automated" },
    { value: "automated", label: "Automated / unattended" },
  ],
};

export const FINDER_OPTION_TYPES = new Set(Object.keys(optionSeeds));
let seedPromise;

export function finderOptionId(type, label) {
  return `${type}:${normalizedLabel(label).replace(/\s+/g, "-").slice(0, 100)}`;
}

// Names in other scripts have no a-z or 0-9 left to compare, so they stay as typed.
function normalizedLabel(label) {
  return normalizeFinderText(label) || label.toLowerCase();
}

export async function ensureFinderOptions(db) {
  if (!seedPromise) {
    const operations = Object.entries(optionSeeds).flatMap(([type, options]) =>
      options.map((option) => ({
        updateOne: {
          filter: { id: finderOptionId(type, option.label) },
          update: {
            $setOnInsert: {
              id: finderOptionId(type, option.label),
              type,
              value: option.value,
              label: option.label,
              description: option.description ?? "",
              normalizedLabel: normalizeFinderText(option.label),
              source: "system",
              status: "active",
              createdAt: new Date(),
            },
          },
          upsert: true,
        },
      }))
    );
    seedPromise = db.collection("finderOptions").bulkWrite(operations, { ordered: false })
      .then(() => Promise.all([
        db.collection("finderOptions").createIndex({ id: 1 }, { unique: true }),
        db.collection("finderOptions").createIndex({ type: 1, status: 1, normalizedLabel: 1 }),
      ]))
      .catch((error) => { seedPromise = null; throw error; });
  }
  return seedPromise;
}

/**
 * Keeps the email of everyone who submitted the finder with this role or
 * interest on the choice itself (`contactEmails`; never sent to the browser).
 * A word that is not on the list yet joins it here, so none is saved before its
 * visitor has given an email.
 */
export async function recordFinderChoice(db, { type, value, email, now }) {
  await ensureFinderOptions(db);
  const options = db.collection("finderOptions");
  const used = {
    $addToSet: { contactEmails: email },
    $set: { lastUsedAt: now },
    $inc: { submissionCount: 1 },
  };
  const known = await options.updateOne({ type, value }, used);
  if (known.matchedCount) return;

  const label = value.replace(/\s+/g, " ");
  const id = finderOptionId(type, label);
  await options.updateOne(
    { id },
    {
      ...used,
      $setOnInsert: {
        id, type, value: label, label, normalizedLabel: normalizedLabel(label),
        description: "Added by a website visitor", source: "visitor", status: "active", createdAt: now,
      },
    },
    { upsert: true }
  );
}
