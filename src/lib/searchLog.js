"use client";

import { collectTracking } from "@/lib/browserTracking";

// Saves what visitors search for, one row per search, exactly as they typed it
// (/api/search-log adds what was found). Results show while they type, so a
// search is saved once they pause, press Enter, open a result, close the search
// or leave the page: never letter by letter.
//
// Typing on after a pause ("rotary" → "rotary evaporator") updates the same row.
// Another word ("rotry" → "rotary") starts a new one, so misspellings stay on record.

const PAUSE_MS = 1500;
const MIN_LENGTH = 2;

// The search saved last, and one that still has to be saved.
// Each is { query, source, brands, industries, applications }.
let saved = null;
let waiting = null;
let timer;
let watchingPage = false;

const newId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
const cleaned = (search) => ({ ...search, query: search.query.trim() });

function save(search, { ended = false, clicked } = {}) {
  window.clearTimeout(timer);
  waiting = null;
  const same = saved?.query === search.query;
  if (same && !clicked) {
    saved.ended ||= ended;
    return;
  }
  const continues = saved && !saved.ended && search.query.startsWith(saved.query);
  saved = { ...search, searchId: same || continues ? saved.searchId : newId(), ended: ended || Boolean(clicked) };
  const { ended: _, ...row } = saved;
  fetch("/api/search-log", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...row, clicked, ...collectTracking() }),
    keepalive: true,
  }).catch(() => {});
}

function watchPage() {
  if (watchingPage) return;
  watchingPage = true;
  const flush = () => waiting && save(waiting);
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flush());
}

/** The visitor is typing: saved when they pause. */
export function typedSearch(search) {
  const next = cleaned(search);
  if (!next.query) {
    closedSearch();
    return;
  }
  window.clearTimeout(timer);
  waiting = null;
  if (next.query.length < MIN_LENGTH || next.query === saved?.query) return;
  // Taking letters off the last search is not a new one yet.
  if (saved && !saved.ended && saved.query.startsWith(next.query)) return;
  watchPage();
  waiting = next;
  timer = window.setTimeout(() => save(next), PAUSE_MS);
}

/** The visitor pressed Enter or Search. */
export function submittedSearch(search) {
  const next = cleaned(search);
  if (next.query.length >= MIN_LENGTH) save(next, { ended: true });
}

/** The visitor closed the search or emptied the box. */
export function closedSearch() {
  if (waiting) save(waiting, { ended: true });
  else if (saved) saved.ended = true;
}

/** The visitor opened a result: { name, href }. */
export function openedResult(search, { name, href }) {
  save(cleaned(search), { clicked: { name, href } });
}

/** The search on record for these words; none when a link led to this list. */
export const searchOnRecord = (query) => [saved, waiting].find((search) => search?.query === query.trim());
