const STORAGE_KEY = "ikp_pulse_seen_ids";

// Which notifications this visitor has already opened the list on, by id.
export function getSeenPulseIds() {
  if (typeof window === "undefined") return [];
  try {
    const ids = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

// Only the ids in the list now are kept, so it never grows.
export function markPulseSeen(ids) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Private mode or blocked storage: the badge just won't remember.
  }
}
