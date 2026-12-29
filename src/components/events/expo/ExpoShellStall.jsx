"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiGrid, FiMapPin, FiMaximize2, FiPause, FiPlay } from "react-icons/fi";
import Eyebrow from "@/components/our-story-preview/Eyebrow";
import { useReducedMotion } from "@/components/our-story-preview/motion";
import { expoStatusLabel } from "@/data/expoShows";
import ExpoFlipCalendar from "./ExpoFlipCalendar";
import ExpoPosterViewer from "./ExpoPosterViewer";
import { ItemLink, ItemVisual, useExpoStatus } from "./expoParts";
import styles from "./ExpoShellStall.module.css";

// The drawing: a shell scheme stall seen from the aisle, viewBox from y 40.
// It is a square room in true perspective: the back wall is x 270–730,
// y 170–420, the eye is level with (500, 300), and the side walls run out to
// the front posts at x 70 and 930. The CSS hangs the posters on the side
// walls with the same perspective (989 units), so the numbers here and in
// ExpoShellStall.module.css go together.
const VIEW = "0 40 1000 580";
const PANEL = 460 / 3;
const PANELS = [0, 1, 2].map((index) => 270 + PANEL * index);
const LAMPS = PANELS.map((x) => x + PANEL / 2);
const FLOOR_RAYS = [1, 2, 3, 4, 5].map((index) => `M${270 + (460 / 6) * index} 420 L${70 + (860 / 6) * index} 524`);

// Nine posters on nine wall panels, walking round the stall: three on the
// left wall, three on the back, three on the right.
const WALLS = [
  { key: "left", from: 0 },
  { key: "back", from: 3 },
  { key: "right", from: 6 },
];

// The instruments stand on the counter three at a time: those with a photo
// first, then those with only their brand's logo, each in the team's order.
const hasPhoto = (item) => Boolean(item.image && !item.logo);
function setsOf(display) {
  const inOrder = [...display.filter(hasPhoto), ...display.filter((item) => !hasPhoto(item))];
  return Array.from({ length: Math.ceil(inOrder.length / 3) }, (_, index) => inOrder.slice(index * 3, index * 3 + 3));
}

// How long each three stay up, and the first wait, which includes the stall
// building itself.
const HOLD_MS = 4000;
const FIRST_HOLD_MS = 6500;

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

// Behind the posters: the floor and the three walls.
function StallRoom() {
  return (
    <svg aria-hidden="true" className={styles.layer} viewBox={VIEW}>
      <g className={styles.floor}>
        <path className={styles.fill} d="M270 420 L730 420 L930 524 L70 524 Z" fill="#f1f1f1" />
        <Stroke d="M270 420 L730 420 L930 524 L70 524 Z" />
        {FLOOR_RAYS.map((d) => (
          <Stroke d={d} key={d} />
        ))}
        <Stroke d="M227.8 442 H772.2" />
        <Stroke d="M166.6 473.9 H833.4" />
      </g>
      <g className={styles.sides}>
        <path className={styles.fill} d="M270 170 L70 57 L70 524 L270 420 Z" fill="#fafafa" />
        <path className={styles.fill} d="M730 170 L930 57 L930 524 L730 420 Z" fill="#fafafa" />
        <Stroke d="M270 170 L70 57" />
        <Stroke d="M270 420 L70 524" />
        <Stroke d="M227.8 146.1 V442" />
        <Stroke d="M166.6 111.6 V473.9" />
        <Stroke d="M730 170 L930 57" />
        <Stroke d="M730 420 L930 524" />
        <Stroke d="M772.2 146.1 V442" />
        <Stroke d="M833.4 111.6 V473.9" />
      </g>
      <g className={styles.back}>
        <path className={styles.fill} d="M270 170 H730 V420 H270 Z" fill="#ffffff" />
        <Stroke d="M270 170 H730 V420 H270 Z" />
        {PANELS.slice(1).map((x) => (
          <Stroke d={`M${x} 170 V420`} key={x} />
        ))}
      </g>
    </svg>
  );
}

// In front of the posters: the lights, the front posts, the fascia with
// Inkarp's name and the stall number, and the counter.
function StallFront({ number }) {
  return (
    <svg aria-hidden="true" className={styles.layer} viewBox={VIEW}>
      <defs>
        <linearGradient id="expo-poster-cone" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffd27a" stopOpacity="0.5" />
          <stop offset="0.6" stopColor="#ffd27a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="expo-counter-face" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.86" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id="expo-counter-edge" x1="0" x2="0" y1="548" y2="620">
          <stop offset="0" stopColor="#161616" />
          <stop offset="0.7" stopColor="#161616" />
          <stop offset="1" stopColor="#161616" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className={styles.lights}>
        {LAMPS.map((x) => (
          <path d={`M${x - 6} 132 L${x + 6} 132 L${x + 66} 408 L${x - 66} 408 Z`} fill="url(#expo-poster-cone)" key={x} />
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
            {number}
          </text>
        </g>
      </g>

      <g className={styles.counterTop}>
        <path d="M170 548 H830 V620 H170 Z" fill="url(#expo-counter-face)" />
        <path d="M170 548 V620 M830 548 V620" fill="none" stroke="url(#expo-counter-edge)" strokeWidth="2" />
        <path d="M196.4 528 H803.6 L830 548 H170 Z" fill="#fdfdfd" stroke="#161616" strokeLinejoin="round" strokeWidth="2" />
        <path d="M170 551.5 H830" stroke="#be0010" strokeWidth="3" />
      </g>
    </svg>
  );
}

function CounterItem({ item }) {
  const body = (
    <>
      <span className={styles.card} data-photo={hasPhoto(item) ? "" : undefined}>
        <span className={styles.picture}>
          <ItemVisual item={item} sizes="170px" />
        </span>
      </span>
      <span className={styles.label}>
        <span className="block truncate font-mono text-[9px] uppercase leading-[1.3] tracking-[0.12em] text-ink-soft">{item.brand}</span>
        <span className="mt-0.5 block font-semibold leading-tight text-ink">
          {item.name}
          {item.href ? <FiArrowRight aria-hidden="true" className="ml-1 inline size-3 text-red" /> : null}
        </span>
      </span>
    </>
  );
  return item.href ? (
    <ItemLink aria-label={`${item.brand} ${item.name}: view product`} className={styles.item} item={item}>
      {body}
    </ItemLink>
  ) : (
    <div className={styles.item}>{body}</div>
  );
}

/**
 * The shell stall with its posters up (Pharmalab Chem Expo, `layout: "stall"`):
 * a line drawing of the stall builds itself as the page opens, the nine
 * printed posters unroll on its nine wall panels, and the instruments stand on
 * the counter in front, three at a time. A click on a poster, or "See all 10
 * posters", opens them large (ExpoPosterViewer).
 * The instruments slide along the counter by themselves every few seconds, at
 * every screen size, and never follow the page's scroll (the team's wish, 29
 * Dec 2026). They wait while the mouse or the keyboard is on one of them and
 * while a poster is open; there are arrows and a pause button too.
 * The names are printed on the front of the counter; phones have no room for
 * that, so there they are in a caption under the drawing.
 * Reduced motion: the finished stall, no changing until an arrow is used.
 */
export default function ExpoShellStall({ show }) {
  const sets = setsOf(show.display);
  const posters = show.posters ?? [];
  const reduced = useReducedMotion();
  // Which three are on the counter, which three just left it (null until the
  // first change: the first three wait for the stall to finish building), and
  // which way they went.
  const [{ set, leaving, step }, setSlide] = useState({ set: 0, leaving: null, step: 1 });
  const moved = leaving !== null;
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [openPoster, setOpenPoster] = useState(null);
  // The countdown calendar covers the days before the show; the chip says
  // "On now" or "Completed" after that.
  const status = useExpoStatus(show);
  const chip = status && status.state !== "upcoming" ? expoStatusLabel(status) : "";

  const go = (by) => setSlide((now) => ({ set: (now.set + by + sets.length) % sets.length, leaving: now.set, step: by }));

  const waiting = reduced || paused || holding || openPoster !== null || sets.length < 2;
  useEffect(() => {
    if (waiting) return undefined;
    const wait = moved ? HOLD_MS : FIRST_HOLD_MS;
    let timer = 0;
    const next = () => {
      // Still behind the loading screen: the stall has not been seen yet.
      if (document.documentElement.hasAttribute("data-page-loading")) {
        timer = window.setTimeout(next, wait);
        return;
      }
      setSlide((now) => ({ set: (now.set + 1) % sets.length, leaving: now.set, step: 1 }));
    };
    timer = window.setTimeout(next, wait);
    return () => window.clearTimeout(timer);
  }, [set, moved, waiting, sets.length]);

  // The three on the counter, the three leaving it and, out of sight so their
  // pictures are ready, the three that come next.
  const onCounter = [...new Set([set, ...(moved ? [leaving] : []), (set + 1) % sets.length])];
  const first = set * 3 + 1;
  const last = set * 3 + (sets[set]?.length ?? 0);
  const autoplay = !reduced && !paused;

  return (
    <div className={styles.root} data-scroll-skip>
      <section aria-labelledby="expo-title" className={styles.scene}>
        <div className={styles.inner}>
          <div className="mx-auto grid w-full max-w-[1240px] gap-8 px-4 sm:px-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:gap-10 lg:px-8">
            <div className="min-w-0">
              <Eyebrow>We’re exhibiting · You’re invited</Eyebrow>
              {show.logo ? (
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
              {/* The dates are on the calendar page above, so this box gives
                  the venue only. No register button: the "Register now" pill
                  at the bottom of the screen is on the events page for this show. */}
              <ul className={`${styles.where} mt-5`}>
                <li className="flex items-start gap-2.5">
                  <FiMapPin aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-red" />
                  {show.venue}
                </li>
              </ul>
            </div>

            <div className={styles.column}>
              <div className={styles.stage}>
                <StallRoom />
                <div className={styles.walls}>
                  {WALLS.map((wall) => (
                    <div className={styles.wall} data-wall={wall.key} key={wall.key}>
                      {posters.slice(wall.from, wall.from + 3).map((poster, position) => {
                        const index = wall.from + position;
                        return (
                          <span className={styles.panel} key={poster.src} style={{ "--n": index }}>
                            <button
                              aria-label={`Poster ${index + 1}: ${poster.brands.map((brand) => brand.name).join(", ")}. Open it large`}
                              className={styles.poster}
                              onClick={() => setOpenPoster(index)}
                              type="button"
                            >
                              <Image alt="" className="object-cover" fill sizes="(min-width: 1024px) 200px, 128px" src={poster.src} />
                              <FiMaximize2 aria-hidden="true" className={styles.zoom} />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
                <StallFront number={show.stall} />
                <div
                  className={styles.items}
                  data-first={moved ? undefined : ""}
                  onBlur={() => setHolding(false)}
                  onFocus={() => setHolding(true)}
                  onPointerEnter={(event) => setHolding(event.pointerType === "mouse")}
                  onPointerLeave={() => setHolding(false)}
                  style={{ "--from": step > 0 ? "100%" : "-100%", "--to": step > 0 ? "-100%" : "100%" }}
                >
                  {onCounter.map((number) => {
                    const place = number === set ? (moved ? "in" : "first") : number === leaving ? "out" : "next";
                    const shown = number === set;
                    return (
                      <div className={styles.set} data-place={place} inert={!shown} key={number}>
                        {sets[number].map((item) => (
                          <CounterItem item={item} key={`${item.brand}-${item.name}`} />
                        ))}
                        {number === sets.length - 1 && sets[number].length < 3 ? (
                          <div className={styles.item}>
                            <span className={`${styles.card} ${styles.cardEnd}`}>
                              <span className="font-display text-[17px] font-bold leading-none text-red sm:text-[30px]">{show.display.length}</span>
                              <span className="mt-1 block text-[9px] font-semibold leading-tight text-ink sm:text-[12.5px]">
                                <span className="sm:hidden">in all</span>
                                <span className="hidden sm:inline">instruments in all</span>
                              </span>
                            </span>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
              <ul className={styles.names} data-first={moved ? undefined : ""} key={set}>
                {(sets[set] ?? []).map((item) => (
                  <li className="min-w-0" key={`${item.brand}-${item.name}`}>
                    <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">{item.brand}</span>
                    <span className="block text-[12px] font-semibold leading-tight text-ink">{item.name}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.controls}>
                {sets.length > 1 ? (
                  <div className={styles.group}>
                    <button aria-label="Previous instruments" className={styles.control} onClick={() => go(-1)} type="button">
                      <FiChevronLeft aria-hidden="true" className="size-4" />
                    </button>
                    <p className={styles.counter}>
                      On display <strong>{String(first).padStart(2, "0")}{last > first ? `–${String(last).padStart(2, "0")}` : ""}</strong> of {show.display.length}
                    </p>
                    <button aria-label="Next instruments" className={styles.control} onClick={() => go(1)} type="button">
                      <FiChevronRight aria-hidden="true" className="size-4" />
                    </button>
                    {reduced ? null : (
                      <button aria-label={autoplay ? "Pause the instruments changing" : "Play the instruments changing"} className={styles.control} onClick={() => setPaused((value) => !value)} type="button">
                        {autoplay ? <FiPause aria-hidden="true" className="size-3.5" /> : <FiPlay aria-hidden="true" className="size-3.5" />}
                      </button>
                    )}
                  </div>
                ) : null}
                {posters.length ? (
                  <button className={styles.all} onClick={() => setOpenPoster(0)} type="button">
                    <FiGrid aria-hidden="true" className="size-4 text-red" />
                    See all {posters.length} posters
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
      {openPoster !== null ? <ExpoPosterViewer onClose={() => setOpenPoster(null)} posters={posters} startAt={openPoster} title={`${show.name}: the posters on our stall`} /> : null}
    </div>
  );
}
