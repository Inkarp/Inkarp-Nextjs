"use client";

import { useCallback, useEffect, useState } from "react";

// Results from /api/search while the visitor types.

const WAIT_MS = 200;
const MIN_LENGTH = 2;
const NOTHING = { url: "", data: null, failed: false };

// Answers already fetched on this visit, so going back a letter is instant.
const answers = new Map();

/**
 * `text`: what is in the search box. `params`: the route's other parameters, as
 * a query string ("limit=12&blogs=1").
 * Until the next answer arrives `data` stays the one before; `data.query` says
 * which words it is for.
 */
export function useLiveSearch(text, params = "") {
  const query = text.trim();
  const url = query.length >= MIN_LENGTH ? `/api/search?q=${encodeURIComponent(query)}${params && `&${params}`}` : "";
  const [shown, setShown] = useState(NOTHING);
  const [attempt, setAttempt] = useState(0);
  // An emptied box forgets its results, so they don't flash up with the next word.
  if (!url && shown.url) setShown(NOTHING);

  useEffect(() => {
    if (!url) return undefined;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        if (!answers.has(url)) {
          const response = await fetch(url, { signal: controller.signal });
          if (!response.ok) throw new Error(`Search answered ${response.status}`);
          answers.set(url, await response.json());
        }
        if (!controller.signal.aborted) setShown({ url, data: answers.get(url), failed: false });
      } catch {
        if (!controller.signal.aborted) setShown({ url, data: null, failed: true });
      }
    }, answers.has(url) ? 0 : WAIT_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [url, attempt]);

  return {
    data: shown.data,
    searching: Boolean(url) && shown.url !== url,
    failed: shown.failed && shown.url === url,
    retry: useCallback(() => setAttempt((count) => count + 1), []),
  };
}
