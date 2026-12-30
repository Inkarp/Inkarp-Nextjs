import { OTHER_CITY_NAMES, solutionFinderInstitutions } from "@/data/finderInstitutions";
import { getDb } from "@/lib/mongodb";
import { institutionKey, normalizeFinderText, visitorInstitution } from "@/lib/solutionFinder";

let seedPromise;

/**
 * Adds the checked-in starter directory without overwriting future admin edits.
 * Once the user's full institution file is imported, those records can coexist
 * with or replace these stable IDs.
 */
export async function ensureInstitutionSeeds(db) {
  if (!seedPromise) {
    seedPromise = db.collection("institutions").bulkWrite(
      solutionFinderInstitutions.map((institution) => ({
        updateOne: {
          filter: { id: institution.id },
          update: {
            $setOnInsert: {
              ...institution,
              normalizedName: normalizeFinderText(institution.name),
              createdAt: new Date(),
            },
          },
          upsert: true,
        },
      })),
      { ordered: false }
    ).then(async () => {
      await Promise.all([
        db.collection("institutions").createIndex({ id: 1 }, { unique: true }),
        db.collection("institutions").createIndex({ status: 1, normalizedName: 1 }),
        db.collection("solutionFinderSessions").createIndex({ sessionId: 1 }, { unique: true }),
        db.collection("finderEvents").createIndex({ createdAt: 1 }, { expireAfterSeconds: 365 * 86400 }),
      ]);
    }).catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

const MAX_SUGGESTIONS = 40;
const REFRESH_AFTER_MS = 60_000;
const LONGEST_WAIT_MS = 800;

// What a search compares: every name the organisation goes by, and its place.
function searchable({ id, name, aliases = [], city = "", state = "" }) {
  const names = [...new Set([name, ...aliases].map(institutionKey))];
  const place = institutionKey([city, OTHER_CITY_NAMES[city] ?? "", state].join(" "));
  return { id, name, names, nameWords: names.join(" ").split(" "), placeWords: place.split(" ") };
}

const LISTED = solutionFinderInstitutions.map(searchable);
const LISTED_IDS = new Set(LISTED.map((entry) => entry.id));
const LISTED_NAMES = new Set(LISTED.flatMap((entry) => entry.names));

// Visitors typed these, and other visitors will see them: leave out what cannot
// be the name of an organisation (web and mail addresses, code, a few letters).
function fitToSuggest(name) {
  return typeof name === "string"
    && name.length <= 90
    && (name.match(/\p{L}/gu)?.length ?? 0) >= 3
    && !/[<>{}[\]\\@]|https?:|www\.|\.(com|in|org|net|io|co)\b/i.test(name);
}

async function loadAddedInstitutions() {
  const db = await getDb();
  const newest = { limit: 3000, sort: { createdAt: -1 } };
  const [approved, typed] = await Promise.all([
    db.collection("institutions")
      .find({ status: "approved" }, { ...newest, projection: { _id: 0, id: 1, name: 1, aliases: 1, city: 1, state: 1 } })
      .toArray(),
    db.collection("institutionRequests")
      .find({ status: "pending" }, { ...newest, projection: { _id: 0, name: 1 } })
      .toArray(),
  ]);
  const seen = new Set(LISTED_NAMES);
  return [
    ...approved.filter((record) => !LISTED_IDS.has(record.id)),
    ...typed.filter((record) => fitToSuggest(record.name)).map((record) => visitorInstitution(record.name)),
  ].filter((record) => {
    const key = institutionKey(record.name);
    if (!key || seen.has(key) || !fitToSuggest(record.name)) return false;
    seen.add(key);
    return true;
  }).map(searchable);
}

let added = [];
let refreshAt = 0;
let refreshing = null;

// The database's names are kept in memory and refreshed every minute, so a
// search is instant and a slow or missing database never holds it up: the
// checked-in list still answers.
async function addedInstitutions() {
  if (Date.now() >= refreshAt && !refreshing) {
    refreshAt = Date.now() + REFRESH_AFTER_MS;
    refreshing = loadAddedInstitutions()
      .then((records) => { added = records; })
      .catch((error) => { console.error("[institutions] using the built-in list only:", error.message); })
      .finally(() => { refreshing = null; });
    await Promise.race([refreshing, new Promise((resolve) => setTimeout(resolve, LONGEST_WAIT_MS))]);
  }
  return added;
}

// 0 is no match. "iit hyd" and "iisc bangalore" both have to work, so each word
// may begin a word of the name or of the place, but one must be of the name.
function matchScore({ names, nameWords, placeWords }, query, words) {
  if (names.includes(query)) return 5;
  if (names.some((name) => name.startsWith(query))) return 4;
  const inName = words.map((word) => nameWords.some((known) => known.startsWith(word)));
  if (inName.every(Boolean)) return 3;
  if (inName.some(Boolean) && words.every((word, index) => inName[index] || placeWords.some((known) => known.startsWith(word)))) return 2;
  return query.length >= 3 && names.some((name) => name.includes(query)) ? 1 : 0;
}

/** Organisations to suggest for what the visitor has typed so far, best first. */
export async function searchInstitutions(text) {
  const query = institutionKey(text).slice(0, 80).trim();
  if (query.length < 2) return [];
  const words = query.split(" ");
  return [...LISTED, ...await addedInstitutions()]
    .map((entry) => ({ entry, score: matchScore(entry, query, words) }))
    .filter((item) => item.score)
    .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
    .slice(0, MAX_SUGGESTIONS)
    .map(({ entry }) => ({ id: entry.id, name: entry.name }));
}
