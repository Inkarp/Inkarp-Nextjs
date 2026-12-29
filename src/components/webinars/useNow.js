"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick) {
  const timer = window.setInterval(onTick, 1000);
  return () => window.clearInterval(timer);
}

/**
 * The current time in ms, rounded down to `step`, so a component redraws only
 * once per step. The server and the first draw in the browser both use
 * `initialNow` (from the page), so they always match.
 */
export default function useNow(step, initialNow) {
  const round = (ms) => Math.floor(ms / step) * step;
  return useSyncExternalStore(subscribe, () => round(Date.now()), () => round(initialNow));
}
