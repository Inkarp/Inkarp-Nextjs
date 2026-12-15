"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FiArrowRight, FiCalendar, FiChevronLeft, FiChevronRight, FiMapPin, FiPause, FiPlay } from "react-icons/fi";
import Eyebrow from "@/components/our-story-preview/Eyebrow";
import { clamp01, useReducedMotion, useRevealRoot, useScrollFrame } from "@/components/our-story-preview/motion";
import { expoStatusLabel } from "@/data/expoShows";
import ExpoFlipCalendar from "./ExpoFlipCalendar";
import { ItemLink, ItemVisual, useExpoStatus } from "./expoParts";
import styles from "./ExpoShellStall.module.css";

// The drawing: a shell scheme stall seen from the aisle, viewBox from y 40
// to 532 (the fascia's top is at y 50, the floor's front edge at y 524).
// Back wall x 270–730, y 170–420, in three panels; side walls run out to the
// front posts at x 70 and 930; the fascia board sits across the front.
const PANEL = 460 / 3;
const PANELS = [0, 1, 2].map((index) => 270 + PANEL * index);
const LAMPS = PANELS.map((x) => x + PANEL / 2);
const FLOOR_RAYS = [1, 2, 3, 4, 5].map((index) => `M${270 + (460 / 6) * index} 420 L${70 + (860 / 6) * index} 524`);

// The instruments go up three at a time, one on each back wall panel.
const setsOf = (display) => Array.from({ length: Math.ceil(display.length / 3) }, (_, index) => display.slice(index * 3, index * 3 + 3));

// How long each three stay up, and the first wait, which includes the stall
// building itself (about two seconds, in the CSS). Phones and tablets only;
// on a desktop scrolling changes them.
const HOLD_MS = 4000;
const FIRST_HOLD_MS = 6000;

// Desktop with motion: the stall holds on screen for a short scroll (a 130vh
// spacer under it in the CSS, under the same media query) and scrolling
// moves through the instruments.
const SCROLLING = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
function subscribeScrolling(onChange) {
  const media = window.matchMedia(SCROLLING);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const scrollingNow = () => window.matchMedia(SCROLLING).matches;

// Where the stall holds: centred on screen, but never lower than where it
// sits when the page opens (so no gap opens above it on a tall screen).
function placeHold(scene) {
  const pin = scene.firstElementChild;
  const opensAt = scene.getBoundingClientRect().top + window.scrollY;
  const top = Math.min(opensAt, Math.max(12, (window.innerHeight - pin.offsetHeight) / 2));
  scene.style.setProperty("--pin-top", `${Math.round(top)}px`);
}

// 0–1 through the hold: from the stall reaching its place to leaving it.
function holdProgress(scene) {
  const pin = scene.firstElementChild;
  const top = parseFloat(getComputedStyle(pin).top) || 0;
  const travel = scene.offsetHeight - pin.offsetHeight;
  if (travel <= 0) return 0;
  return clamp01((top - scene.getBoundingClientRect().top) / travel);
}

// A line of the drawing: a faint dashed plan line, drawn over in ink as the
// stall goes up.
function Stroke({ d }) {
  return (
    <>
      <path className={styles.plan} d={d} />
      <path className={styles.draw} d={d} pathLength="1" />
    </>
  );
}

function BoothDrawing({ stall }) {
  return (
    <svg aria-hidden="true" className="block h-auto w-full overflow-visible" viewBox="0 40 1000 492">
      <defs>
        <linearGradient id="expo-cone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="expo-glow">
          <stop offset="0" stopColor="#ffe2a3" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe2a3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className={styles.floor}>
        <path className={styles.fill} d="M270 420 L730 420 L930 524 L70 524 Z" fill="#f1f1f1" />
        <Stroke d="M270 420 L730 420 L930 524 L70 524 Z" />
        {FLOOR_RAYS.map((d) => (
          <Stroke d={d} key={d} />
        ))}
        <Stroke d="M200 456.4 H800" />
        <Stroke d="M130 492.8 H870" />
      </g>

      <g className={styles.sides}>
        <path className={styles.fill} d="M270 170 L70 57 L70 524 L270 420 Z" fill="#fafafa" />
        <path className={styles.fill} d="M730 170 L930 57 L930 524 L730 420 Z" fill="#fafafa" />
        <Stroke d="M270 170 L70 57" />
        <Stroke d="M270 420 L70 524" />
        <Stroke d="M210 136.1 V451.2" />
        <Stroke d="M146 99.9 V484.5" />
        <Stroke d="M730 170 L930 57" />
        <Stroke d="M730 420 L930 524" />
        <Stroke d="M790 136.1 V451.2" />
        <Stroke d="M854 99.9 V484.5" />
      </g>

      <g className={styles.back}>
        <path className={styles.fill} d="M270 170 H730 V420 H270 Z" fill="#ffffff" />
        <Stroke d="M270 170 H730 V420 H270 Z" />
        <Stroke d="M270 179 H730" />
        <Stroke d="M270 411 H730" />
        {PANELS.slice(1).map((x) => (
          <Stroke d={`M${x} 170 V420`} key={x} />
        ))}
      </g>

      <g className={styles.lights}>
        {LAMPS.map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="290" fill="url(#expo-glow)" rx="74" ry="112" />
            <path d={`M${x - 6} 132 L${x + 6} 132 L${x + 66} 408 L${x - 66} 408 Z`} fill="url(#expo-cone)" />
          </g>
        ))}
      </g>

      <path className={styles.plan} d="M60 50 H940 V108 H60 Z M64 108 V524 M936 108 V524" />

      <g className={styles.fascia}>
        <path d="M64 50 V524 M936 50 V524" fill="none" stroke="#161616" strokeWidth="5" />
        {LAMPS.map((x) => (
          <g key={x}>
            <path d={`M${x} 108 V122`} stroke="#161616" strokeWidth="2.5" />
            <path d={`M${x - 10} 121 H${x + 10} L${x + 6} 133 H${x - 6} Z`} fill="#161616" />
          </g>
        ))}
        <rect fill="#ffffff" height="58" stroke="#161616" strokeWidth="2.5" width="880" x="60" y="50" />
        <g className={styles.lettering}>
          <text className="font-display" fill="#161616" fontSize="24" fontWeight="800" letterSpacing="3" x="98" y="88">
            INKARP INSTRUMENTS PVT LTD
          </text>
          <text className="font-mono" fill="#5f6368" fontSize="12" letterSpacing="3" textAnchor="end" x="822" y="86">
            STALL
          </text>
          <text className="font-display" fill="#be0010" fontSize="32" fontWeight="800" textAnchor="end" x="904" y="91">
            {stall}
          </text>
        </g>
      </g>
    </svg>
  );
}

// A card's name, with a hyphenation point inside a run-together name
// ("Nano-Photometer") so it can break on a narrow card; display only.
const breakable = (name) => name.replace(/([a-z])([A-Z])/g, "$1\u00AD$2");

function PanelItem({ item }) {
  const body = (
    <>
      <span className={styles.panelPicture}>
        <ItemVisual item={item} sizes="140px" />
      </span>
      {/* Phones: the panels are too narrow for words, so the tile is the
          picture alone and the names are in the caption under the drawing.
          1280px and up: cards with the words, every card the same size (see
          the CSS). */}
      <span className={styles.panelText}>
        <span className="block font-mono text-[9px] uppercase leading-[1.3] tracking-[0.12em] text-ink-soft">{item.brand}</span>
        <span className="mt-0.5 block text-[12.5px] font-semibold leading-tight text-ink [hyphens:manual]">{breakable(item.name)}</span>
        {item.href ? <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-red">View <FiArrowRight aria-hidden="true" className="size-3" /></span> : null}
      </span>
    </>
  );
  return item.href ? (
    <ItemLink aria-label={`${item.brand} ${item.name}: view product`} className={styles.panelItem} item={item}>
      {body}
    </ItemLink>
  ) : (
    <div className={styles.panelItem}>{body}</div>
  );
}

/**
 * The shell stall (Pharmalab Chem Expo, `layout: "stall"`): a line drawing
 * of a shell scheme stall that builds itself as the page opens (floor, walls,
 * the fascia with Inkarp's name and the stall number, the lights; about two
 * seconds, no scrolling needed), then the instruments go up three at a time
 * on the back wall panels. Under the show's logo, a desk calendar counts down
 * to the first day.
 * Desktop: the stall holds on screen for a short scroll and scrolling moves
 * through the instruments; the arrows scroll there too.
 * Phones and tablets: no hold; the instruments change by themselves every few
 * seconds, with arrows and a pause button, and hold while touched or focused.
 * Below 1280px the panels hold the pictures alone, with the three names in a
 * caption under the drawing; from 1280px they are cards with the words, all
 * the same size. Every instrument is in the list under the stall.
 * Reduced motion: the finished stall, no changing until an arrow is used.
 */
export default function ExpoShellStall({ show }) {
  const sets = setsOf(show.display);
  const rootRef = useRef(null);
  const sceneRef = useRef(null);
  const reduced = useReducedMotion();
  const scrolling = useSyncExternalStore(subscribeScrolling, scrollingNow, () => false);
  const [set, setSet] = useState(0);
  // Whether the three on the wall have changed yet: the first three wait for
  // the stall to finish building before they go up.
  const [moved, setMoved] = useState(false);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  // The countdown calendar covers the days before the show; the chip says
  // "On now" or "Completed" after that.
  const status = useExpoStatus(show);
  const chip = status && status.state !== "upcoming" ? expoStatusLabel(status) : "";
  useRevealRoot(rootRef);

  // Desktop: which three are up follows the scroll through the section.
  useScrollFrame(
    sceneRef,
    (progress) => {
      if (!scrolling || sets.length < 2) return;
      const next = Math.min(sets.length - 1, Math.floor(progress * sets.length));
      if (next !== set) {
        setMoved(true);
        setSet(next);
      }
    },
    holdProgress,
  );

  // Keep the hold centred as the content or the window changes size.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !scrolling) return undefined;
    const place = () => placeHold(scene);
    place();
    const observer = new ResizeObserver(place);
    observer.observe(scene.firstElementChild);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [scrolling]);

  const scrollToSet = (index) => {
    const scene = sceneRef.current;
    if (!scene) return;
    const pin = scene.firstElementChild;
    const hold = parseFloat(getComputedStyle(pin).top) || 0;
    const travel = scene.offsetHeight - pin.offsetHeight;
    const top = scene.getBoundingClientRect().top + window.scrollY - hold + (travel * (index + 0.5)) / sets.length;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const go = (step) => {
    const next = (set + step + sets.length) % sets.length;
    if (scrolling) {
      scrollToSet(next);
      return;
    }
    setMoved(true);
    setSet(next);
  };

  useEffect(() => {
    if (reduced || scrolling || paused || holding || sets.length < 2) return undefined;
    const timer = window.setTimeout(() => {
      setMoved(true);
      setSet((current) => (current + 1) % sets.length);
    }, moved ? HOLD_MS : FIRST_HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [set, moved, paused, holding, reduced, scrolling, sets.length]);

  const first = set * 3 + 1;
  const last = set * 3 + (sets[set]?.length ?? 0);
  const autoplay = !reduced && !scrolling && !paused;

  return (
    <div className={styles.root} data-scroll-skip ref={rootRef}>
      <section aria-labelledby="expo-title" className={styles.scene} ref={sceneRef}>
        <div className={styles.pin}>
          <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:gap-10 lg:px-8">
            <div className="min-w-0">
              <Eyebrow>We’re exhibiting · You’re invited</Eyebrow>
              {show.logo ? (
                // The show's own logo in place of its name, as the PMEC India
                // banner did; the name stays for screen readers and search.
                <h1 className="mt-5" id="expo-title">
                  <Image alt="" className="h-auto w-full max-w-[280px]" height={show.logo.height} priority src={show.logo.src} width={show.logo.width} />
                  <span className="sr-only">{show.name}</span>
                </h1>
              ) : (
                <h1 className="mt-4 text-balance font-display text-[36px] font-semibold leading-[1.04] tracking-tight text-ink sm:text-[44px]" id="expo-title">
                  {show.name}
                </h1>
              )}
              <ExpoFlipCalendar className="mt-6" show={show} />
              {chip ? <p className={`${styles.status} mt-3`}>{chip}</p> : null}
              {/* The only place the dates and venue are given in this section.
                  No register button: the "Register now" pill at the bottom of
                  the screen is on the events page for this show. */}
              <ul className={`${styles.where} mt-5`}>
                <li className="flex items-center gap-2.5">
                  <FiCalendar aria-hidden="true" className="size-[18px] shrink-0 text-red" />
                  {show.dateLabel}
                </li>
                <li className="flex items-start gap-2.5">
                  <FiMapPin aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-red" />
                  {show.venue}
                </li>
              </ul>
            </div>

            <div
              className="relative min-w-0"
              onBlur={() => setHolding(false)}
              onFocus={() => setHolding(true)}
              onMouseEnter={() => setHolding(true)}
              onMouseLeave={() => setHolding(false)}
            >
              <div className="relative">
                <BoothDrawing stall={show.stall} />
                <div className={styles.panels} data-first={moved ? undefined : ""}>
                  {PANELS.map((x, index) => {
                    const item = sets[set]?.[index];
                    return (
                      <div className={styles.panel} key={x} style={{ left: `${((x + 10) / 1000) * 100}%`, width: `${((PANEL - 20) / 1000) * 100}%` }}>
                        {item ? <PanelItem item={item} key={`${set}-${index}`} /> : null}
                        {set === sets.length - 1 && !item ? (
                          <div className={`${styles.panelItem} ${styles.panelEnd}`}>
                            <span className="font-display text-[17px] font-bold leading-none text-red xl:text-[26px]">{show.display.length}</span>
                            <span className="mt-1 block text-[9px] font-semibold leading-tight text-ink xl:text-[12.5px]">
                              <span className="xl:hidden">in all</span>
                              <span className="hidden xl:inline">instruments in all</span>
                            </span>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
              <ul aria-hidden="true" className={styles.names} data-first={moved ? undefined : ""} key={set}>
                {(sets[set] ?? []).map((item) => (
                  <li className="min-w-0" key={`${item.brand}-${item.name}`}>
                    <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">{item.brand}</span>
                    <span className="block text-[12px] font-semibold leading-tight text-ink">{item.name}</span>
                  </li>
                ))}
              </ul>
              {sets.length > 1 ? (
                <div className={styles.controls}>
                  <button aria-label="Previous instruments" className={styles.control} onClick={() => go(-1)} type="button">
                    <FiChevronLeft aria-hidden="true" className="size-4" />
                  </button>
                  <p className={styles.counter}>
                    On display <strong>{String(first).padStart(2, "0")}{last > first ? `–${String(last).padStart(2, "0")}` : ""}</strong> of {show.display.length}
                  </p>
                  <button aria-label="Next instruments" className={styles.control} onClick={() => go(1)} type="button">
                    <FiChevronRight aria-hidden="true" className="size-4" />
                  </button>
                  {reduced || scrolling ? null : (
                    <button aria-label={autoplay ? "Pause the instruments changing" : "Play the instruments changing"} className={styles.control} onClick={() => setPaused((value) => !value)} type="button">
                      {autoplay ? <FiPause aria-hidden="true" className="size-3.5" /> : <FiPlay aria-hidden="true" className="size-3.5" />}
                    </button>
                  )}
                </div>
              ) : null}
              {sets.length > 1 ? (
                <ol aria-hidden="true" className={styles.dots}>
                  {sets.map((_, index) => (
                    <li data-on={index === set ? "" : undefined} key={index} />
                  ))}
                </ol>
              ) : null}
            </div>
          </div>
        </div>
        <div aria-hidden="true" className={styles.holdRoom} />
      </section>

      <section aria-labelledby="expo-list-title" className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-12" id="expo-list">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
          <Eyebrow>Stall {show.stall}</Eyebrow>
          <h2 className="mt-4 font-display text-[28px] font-semibold tracking-tight text-ink sm:text-[36px]" data-reveal="" id="expo-list-title">
            What’s at the stall
          </h2>
          <ol className="mt-8 grid border-t border-ink sm:grid-cols-2 sm:gap-x-10">
            {show.display.map((item, index) => {
              const body = (
                <>
                  <span className="w-7 shrink-0 font-mono text-[12px] font-semibold tabular-nums text-red">{String(index + 1).padStart(2, "0")}</span>
                  <span className="relative block size-12 shrink-0 overflow-hidden border border-line-light bg-white">
                    <ItemVisual iconClassName="size-5 text-ink-soft/60" item={item} sizes="48px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">{item.brand}</span>
                    <span className="block text-[15px] font-semibold leading-snug text-ink">{item.name}</span>
                  </span>
                  {item.href ? <FiArrowRight aria-hidden="true" className="size-4 shrink-0 text-red" /> : null}
                </>
              );
              return (
                <li className={styles.row} data-reveal="" key={`${item.brand}-${item.name}`} style={{ "--i": index % 4 }}>
                  {item.href ? (
                    <ItemLink aria-label={`${item.brand} ${item.name}: view product`} className={styles.rowInner} item={item}>
                      {body}
                    </ItemLink>
                  ) : (
                    <div className={styles.rowInner}>{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
