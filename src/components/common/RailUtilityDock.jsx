"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiBell, FiClock, FiFileText, FiX } from "react-icons/fi";
import { LuPipette } from "react-icons/lu";
import useRecentlyViewed from "@/components/products/useRecentlyViewed";
import { getPulseUpdates } from "@/data/updates";
import { getSeenPulseIds, markPulseSeen } from "@/lib/pulseSeen";

const TYPE_LABEL = { webinar: "WEBINAR", event: "EVENT", magazine: "CATALYSTCue", blog: "BLOG" };

// Auto-show the icon tooltips once per browser session so visitors notice
// the icons: after NUDGE_DELAY_MS each tooltip shows for NUDGE_SHOW_MS in turn.
const NUDGE_KEY = "ikp_header_tips_shown";
const NUDGE_DELAY_MS = 3000;
const NUDGE_SHOW_MS = 4000;

const TAB_CLASS =
  "relative inline-flex size-10 items-center justify-center border border-line-light bg-white text-ink shadow-lg shadow-zinc-900/10 transition hover:-translate-y-0.5 hover:border-red/40 hover:text-red";

// Read the visitor-specific seen state after hydration because this component
// can render inside the server-rendered header. New means the visitor has not
// opened the list since the item joined it.
function computeInitialPulse() {
  const items = getPulseUpdates();
  const seen = new Set(getSeenPulseIds());
  return { updates: items, unseenCount: items.filter((item) => !seen.has(item.id)).length };
}

export default function RailUtilityDock({ placement = "rail" }) {
  const [open, setOpen] = useState(null);
  const [{ updates, unseenCount }, setPulse] = useState(() => ({ updates: getPulseUpdates(), unseenCount: 0 }));
  const recentlyViewed = useRecentlyViewed();
  const dockRef = useRef(null);

  const [nudge, setNudge] = useState(null);

  useEffect(() => {
    setPulse(computeInitialPulse());
  }, []);

  useEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(NUDGE_KEY) === "1";
    } catch {
      alreadyShown = false;
    }
    if (alreadyShown) return undefined;

    const timers = [];
    timers.push(window.setTimeout(() => {
      // The header mounts one dock per breakpoint; only the visible one nudges.
      if (!dockRef.current || dockRef.current.getClientRects().length === 0) return;
      try {
        window.sessionStorage.setItem(NUDGE_KEY, "1");
      } catch {
        // Storage can be blocked; the nudge then simply shows again next load.
      }
      setNudge("pulse");
      timers.push(window.setTimeout(() => setNudge("recent"), NUDGE_SHOW_MS));
      timers.push(window.setTimeout(() => setNudge(null), NUDGE_SHOW_MS * 2));
    }, NUDGE_DELAY_MS));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(event) {
      if (dockRef.current && !dockRef.current.contains(event.target)) setOpen(null);
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(null);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function togglePulse() {
    setNudge(null);
    const opening = open !== "pulse";
    setOpen(opening ? "pulse" : null);
    if (opening) {
      markPulseSeen(updates.map((item) => item.id));
      setPulse((current) => ({ ...current, unseenCount: 0 }));
    }
  }

  const isHeader = placement === "header";

  // Label shown on hover / keyboard focus, and on its own during the one-time
  // nudge; hidden while a panel is open so it never sits on top of the dropdown.
  const tooltip = (text, key) => (
    <span
      className={`pointer-events-none absolute z-50 whitespace-nowrap bg-ink px-2 py-1 text-[11px] font-semibold text-white shadow-lg transition-opacity duration-300 ${
        open ? "opacity-0" : nudge === key ? "opacity-100" : "opacity-0 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100"
      } ${isHeader ? "left-1/2 top-[calc(100%+8px)] -translate-x-1/2" : "left-[calc(100%+8px)] top-1/2 -translate-y-1/2"}`}
      role="tooltip"
    >
      <span
        aria-hidden="true"
        className={`absolute size-2 rotate-45 bg-ink ${isHeader ? "-top-1 left-1/2 -translate-x-1/2" : "-left-1 top-1/2 -translate-y-1/2"}`}
      />
      <span className="relative">{text}</span>
    </span>
  );

  return (
    <div
      className={`pointer-events-auto relative flex items-center gap-2.5 ${isHeader ? "flex-row" : "flex-col"}`}
      ref={dockRef}
    >
      <span className="group/tip relative inline-flex">
        <button
          aria-label={`Notifications${unseenCount ? `, ${unseenCount} new` : ""}`}
          className={`${TAB_CLASS} ${unseenCount > 0 ? "motion-safe:animate-pulse border-red/50 text-red" : ""}`}
          onClick={togglePulse}
          type="button"
        >
          <FiBell aria-hidden="true" />
          {unseenCount > 0 ? (
            <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center bg-red px-1 text-[10px] font-bold text-white ring-2 ring-white">
              {unseenCount > 9 ? "9+" : unseenCount}
            </span>
          ) : null}
        </button>
        {tooltip(unseenCount ? `Notifications (${unseenCount > 9 ? "9+" : unseenCount} new)` : "Notifications", "pulse")}
      </span>

      {/* Always shown so it is discoverable before any product has been viewed. */}
      <span className="group/tip relative inline-flex">
        <button
          aria-label="Last viewed products"
          className={TAB_CLASS}
          onClick={() => {
            setNudge(null);
            setOpen((current) => (current === "recent" ? null : "recent"));
          }}
          type="button"
        >
          <FiClock aria-hidden="true" />
        </button>
        {tooltip("Last viewed products", "recent")}
      </span>

      {open ? (
        <div
          className={`absolute max-h-[min(64vh,480px)] w-[min(320px,calc(100vw-32px))] overflow-y-auto border border-line-light bg-white shadow-2xl shadow-zinc-900/20 animate-[hvc-fade_200ms_ease] ${
            isHeader ? "right-0 top-[calc(100%+12px)]" : "left-[calc(100%+10px)] top-0"
          }`}
          role="dialog"
        >
          <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-line-light bg-white px-3.5 py-3">
            <p className="text-xs font-bold uppercase tracking-wide text-ink">
              {open === "pulse" ? "What's new" : "Last viewed products"}
            </p>
            <button aria-label="Close" className="text-ink-soft transition hover:text-red" onClick={() => setOpen(null)} type="button">
              <FiX />
            </button>
          </div>

          {open === "pulse" ? (
            <ul className="divide-y divide-line-light">
              {updates.length === 0 ? (
                <li className="px-3.5 py-6 text-center text-xs text-ink-soft">Nothing new right now.</li>
              ) : null}
              {updates.map((item) => (
                <li key={item.id}>
                  <Link
                    className="flex items-start gap-2.5 px-3.5 py-3 transition hover:bg-parchment-alt"
                    href={item.href}
                    onClick={() => setOpen(null)}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="inline-flex shrink-0 items-center bg-red/8 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-red">
                          {TYPE_LABEL[item.type] ?? item.type}
                        </span>
                        {item.statusLabel ? (
                          <span
                            className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                              item.status === "live"
                                ? "bg-red text-white motion-safe:animate-pulse"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {item.status === "live" ? <span className="mr-1 size-1.5 rounded-full bg-white" /> : null}
                            {item.statusLabel}
                          </span>
                        ) : null}
                      </span>
                      <span className="mt-1.5 line-clamp-2 block text-xs font-semibold leading-5 text-ink">{item.title}</span>
                      {item.detail ? <span className="mt-0.5 block text-[11px] text-ink-soft">{item.detail}</span> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="divide-y divide-line-light">
              {recentlyViewed.length === 0 ? (
                <li className="px-3.5 py-6 text-center text-xs text-ink-soft">
                  <LuPipette aria-hidden="true" className="mx-auto mb-2 text-xl text-red/40" />
                  No products viewed yet. Products you open will appear here.
                </li>
              ) : null}
              {recentlyViewed.map((item) => (
                <li key={`${item.principalSlug}:${item.slug}`}>
                  <Link
                    className="flex items-center gap-2.5 px-3.5 py-3 transition hover:bg-parchment-alt"
                    href={`/products/${item.slug}`}
                    onClick={() => setOpen(null)}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center border border-line-light bg-parchment-alt">
                      {item.image ? (
                        <Image alt="" className="h-full w-full object-contain p-1" height={36} src={item.image} width={36} />
                      ) : (
                        <FiFileText className="text-ink-soft" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 block text-xs font-semibold leading-5 text-ink">{item.name}</span>
                      {item.principalName ? (
                        <span className="mt-0.5 block text-[10px] text-ink-soft">{item.principalName}</span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
