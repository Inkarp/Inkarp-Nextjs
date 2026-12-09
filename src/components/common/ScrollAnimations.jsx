"use client";

import { useEffect } from "react";

const revealSelector = [
  "[data-reveal]",
  "main section",
  'main article[data-scroll-reveal="true"]',
].join(",");

// Hydration is time-sliced on heavy pages, so a section can still be raw
// server HTML when a sweep runs; adding attributes to it then makes React
// report a hydration mismatch. Such nodes are left for a later sweep.
//
// React tags a DOM node with an internal `__reactFiber$…` key as soon as it
// *starts* hydrating it, before that work is committed, and keeps the tag if
// the attempt is thrown away and redone (an interaction or update mid-way).
// So the tag alone is not enough: this repeats React's own "is it mounted"
// check (getNearestMountedFiber in react-dom): no pending Placement (2) or
// Hydrating (4096) flag on the way up while the fibers are new, and the walk
// ends at the root (tag 3).
const PLACEMENT_OR_HYDRATING = 4098;
const HOST_ROOT = 3;
const isHydrated = (node) => {
  const key = Object.keys(node).find((name) => name.startsWith("__reactFiber$"));
  const fiber = key ? node[key] : null;
  if (!fiber) return false;
  let top = fiber;
  let nearestMounted = fiber;
  for (let next = fiber; next && !next.alternate; next = top.return) {
    top = next;
    if (top.flags & PLACEMENT_OR_HYDRATING) nearestMounted = top.return;
  }
  while (top.return) top = top.return;
  return top.tag === HOST_ROOT && nearestMounted === fiber;
};
const RETRY_MS = 200;
const MAX_RETRIES = 50;

export default function ScrollAnimations() {
  useEffect(() => {
    const observedItems = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.scrollVisible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        // A ratio threshold is measured against the element's full height.
        // Long sections (such as a complete blog article) may never have 12%
        // visible at once, leaving them permanently transparent. Any actual
        // intersection is enough to start the reveal.
        threshold: 0,
      }
    );

    let retryTimer = null;
    let retries = 0;

    const observeRevealItems = () => {
      const revealItems = Array.from(document.querySelectorAll(revealSelector))
        .filter((item) => !item.closest("header"))
        .filter((item) => !item.closest("footer"))
        .filter((item) => !item.closest("[data-scroll-skip]"));

      let waitingForHydration = false;
      revealItems.forEach((item) => {
        if (observedItems.has(item) || item.dataset.scrollVisible === "true") {
          return;
        }
        if (!isHydrated(item)) {
          waitingForHydration = true;
          return;
        }

        item.dataset.scrollReveal = "true";
        observedItems.add(item);
        observer.observe(item);
      });

      // Hydrating a node doesn't mutate the DOM, so the MutationObserver
      // below won't wake us for it - poll until every section is claimed.
      if (waitingForHydration && retryTimer === null && retries < MAX_RETRIES) {
        retries += 1;
        retryTimer = window.setTimeout(() => {
          retryTimer = null;
          observeRevealItems();
        }, RETRY_MS);
      }
    };

    // Defer the initial sweep past the current paint. Running this
    // synchronously in the effect can fire before React finishes hydrating
    // later sections of a heavy page (this component queries the whole
    // document, not just its own subtree), so the DOM it mutates can belong
    // to nodes React hasn't hydrated yet - producing a hydration mismatch
    // warning for attributes React never rendered itself. Two rAFs give
    // hydration a full frame to settle before we touch anything.
    let innerFrame = null;
    const outerFrame = window.requestAnimationFrame(() => {
      innerFrame = window.requestAnimationFrame(observeRevealItems);
    });

    const mutationObserver = new MutationObserver(() => {
      window.requestAnimationFrame(observeRevealItems);
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(outerFrame);
      if (innerFrame !== null) window.cancelAnimationFrame(innerFrame);
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
