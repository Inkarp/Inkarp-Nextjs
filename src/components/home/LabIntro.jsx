"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  LuArrowRight,
  LuAtom,
  LuBeaker,
  LuDna,
  LuFlaskRound,
  LuMicroscope,
  LuPipette,
  LuScale,
  LuTestTubes,
  LuX,
} from "react-icons/lu";
import curtain from "./Curtain.module.css";
import CurtainTab from "./CurtainTab";
import { setStageTop } from "./curtainStage";
import { DexterSanta } from "./DexterSanta";
import { INKARP_LOGO_PATHS, INKARP_LOGO_VIEWBOX } from "./inkarpLogoPaths";
import { LAB_INTRO_STORAGE_KEY } from "./labIntroSession";
import styles from "./LabIntro.module.css";

// Clockwise from the top of the orbit around the flask.
const ORBIT_ICONS = [LuMicroscope, LuDna, LuBeaker, LuAtom, LuTestTubes, LuScale, LuPipette, LuFlaskRound];
const ORBIT_START_S = 0.5;
const ORBIT_STAGGER_S = 0.08;

// Spokes from the flask out to each orbit badge, in the 400-unit dial.
const SPOKES = ORBIT_ICONS.map((_, index) => {
  const angle = (index * 2 * Math.PI) / ORBIT_ICONS.length;
  const point = (radius) => [200 + radius * Math.sin(angle), 200 - radius * Math.cos(angle)];
  const round = (value) => Math.round(value * 100) / 100;
  const [x1, y1] = point(100).map(round);
  const [x2, y2] = point(124).map(round);
  return { x1, y1, x2, y2, delay: ORBIT_START_S + index * ORBIT_STAGGER_S };
});

// x inside the flask neck (48-72), so bubbles rise out of the top cleanly.
const BUBBLES = [
  { x: 55, r: 2.6, delay: 1.1, duration: 1.7 },
  { x: 63, r: 1.8, delay: 1.35, duration: 1.4 },
  { x: 59, r: 3.2, delay: 1.6, duration: 1.9 },
  { x: 66, r: 2.2, delay: 1.85, duration: 1.5 },
  { x: 53, r: 1.6, delay: 2.0, duration: 1.3 },
  { x: 61, r: 2.4, delay: 2.25, duration: 1.6 },
];

const PARTICLES = [
  { left: "8%", top: "72%", size: 6, delay: 0.2, red: true },
  { left: "17%", top: "34%", size: 4, delay: 0.6 },
  { left: "26%", top: "86%", size: 5, delay: 0.9 },
  { left: "71%", top: "18%", size: 5, delay: 0.4, red: true },
  { left: "83%", top: "44%", size: 4, delay: 0.75 },
  { left: "90%", top: "70%", size: 6, delay: 0.3 },
  { left: "62%", top: "88%", size: 4, delay: 1.1, red: true },
  { left: "38%", top: "12%", size: 4, delay: 1.0 },
];

const FALLBACK_END_MS = 6000;
// The Christmas intro holds 1.65s longer so the greeting can be read.
const CHRISTMAS_FALLBACK_END_MS = 7700;
// When the Christmas show ends: the same as `--out` on .christmas in
// LabIntro.module.css, for the curtain frame that sits outside that class.
const CHRISTMAS_OUT = "4.7s";

/** Repeatable scatter (mulberry32): integers only, so server and browser agree. */
function scatter(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Snow for the Christmas intro: across (%), size (px), delay (s), speed (s).
const SNOW = (() => {
  const rand = scatter(2026);
  return Array.from({ length: 56 }, () => ({
    left: `${(rand() * 100).toFixed(1)}%`,
    size: Number((2 + rand() * 5).toFixed(1)),
    delay: `${(-rand() * 8).toFixed(2)}s`,
    duration: `${(5 + rand() * 6).toFixed(2)}s`,
  }));
})();

/** Christmas intro: Dr. Dexter in his Santa hat rises out of the snow with the season's greetings. */
function ChristmasGreeting() {
  return (
    <div aria-hidden="true" className={styles.greet}>
      <div className={styles.card}>
        <p className={styles.from}>Dr. Dexter wishes you a</p>
        <p className={styles.merry}>Merry Christmas</p>
        <p className={styles.newYear}>&amp; a Happy New Year 2027</p>
      </div>
      <DexterSanta className={styles.dexter} hatClassName={styles.dexterHat} imageClassName={styles.dexterImage} priority />
    </div>
  );
}
const FLOATS_HIDDEN_CSS = `body[data-lab-intro="playing"] [data-floating-widget]{visibility:hidden!important}`;

function Molecule({ className }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 100 100">
      <path d="M50 28 69.05 39v22L50 72 30.95 61V39Z" pathLength="1" />
      <circle cx="50" cy="50" pathLength="1" r="12" />
      <path d="M69.05 39 86 29M30.95 61 14 71M50 72v18M50 28V10" pathLength="1" />
      <circle className={styles.atomRed} cx="86" cy="29" r="3.2" />
      <circle cx="14" cy="71" r="3.2" />
      <circle className={styles.atomRed} cx="50" cy="90" r="3.2" />
      <circle cx="50" cy="10" r="3.2" />
    </svg>
  );
}

// Opening animation on the homepage: a flask fills while lab instruments swing
// into orbit around it, the Inkarp logo writes itself in, and an aperture opens
// from the flask onto the page. Once per browser session, only when the visit
// starts on `path` (the homepage), never with reduced motion, and skippable at
// any time. Everything is CSS-timed (LabIntro.module.css), so it ends even
// without JS. `theme="christmas"` plays the same animation on a snowy night,
// with Dr. Dexter in a Santa hat and the season's greetings beside it.
//
// `exit="curtain"` (rendered inside HomeCurtainStage): the show plays on a
// theatre curtain hanging from the campaign strip down to the bottom of the
// screen, with the header still in view, and then rises into the strip
// instead of the aperture opening (Curtain.module.css). Using the page (a
// click, scroll or key) raises it at once. `replay`: the pull tab under the
// strip (HomeCurtainPull) plays it again on its own curtain: no
// once-per-session checks, `paused` until the curtain is down,
// `onTimelineEnd` when the show is over and `onSkip` to close it early.
export default function LabIntro({ path = "/", theme, exit = "iris", replay = false, paused = false, onSkip, onTimelineEnd } = {}) {
  const rootRef = useRef(null);
  const frameRef = useRef(null);
  const [phase, setPhase] = useState("playing");
  const christmas = theme === "christmas";
  const curtainExit = exit === "curtain" && !replay;

  const skip = useCallback(() => {
    if (replay) {
      onSkip?.();
      return;
    }
    setPhase((current) => (current === "playing" ? "skipping" : current));
  }, [onSkip, replay]);

  useLayoutEffect(() => {
    // A replay is started by the visitor: HomeCurtainPull handles the rest.
    if (replay) return undefined;
    // One flag for every look (everyday or festive): the <head> script
    // (LAB_INTRO_SEEN_SCRIPT) reads this same flag to hide the intro before
    // first paint on reloads, so a separate themed flag would let it flash.
    const storageKey = LAB_INTRO_STORAGE_KEY;
    let seen = false;
    try {
      seen = Boolean(window.sessionStorage.getItem(storageKey));
    } catch {
      seen = false;
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const landing = performance.getEntriesByType?.("navigation")?.[0];
    // A client-side navigation back to the page is not "opening the website".
    const landedOnHome = !landing || new URL(landing.name).pathname === path;

    if (seen || reducedMotion || !landedOnHome) {
      const outer = frameRef.current ?? rootRef.current;
      if (outer) outer.style.display = "none";
      return undefined;
    }

    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Private mode: the intro simply plays again on the next homepage load.
    }

    // In the Christmas layout the flask sits off-centre: open the aperture
    // from wherever it actually is.
    const root = rootRef.current;
    const flask = root?.querySelector("[data-intro-flask]");
    if (theme && root && flask) {
      const box = flask.getBoundingClientRect();
      root.style.setProperty("--iris-x", `${Math.round(box.left + box.width / 2)}px`);
      root.style.setProperty("--iris-y", `${Math.round(box.top + box.height * 0.6)}px`);
    }
    // The curtain hangs from the strip's top edge and reaches the bottom of
    // the screen. The header settles its height after load and fonts or a
    // late banner can move the strip, so it follows that edge while it plays.
    let followId = 0;
    const follow = () => {
      // Gone once it has risen (the intro renders nothing but its style then).
      if (!frameRef.current) return;
      setStageTop(frameRef.current);
      followId = window.requestAnimationFrame(follow);
    };
    if (curtainExit) follow();

    // The chat launcher sits at the maximum z-index, above any overlay, so the
    // floating widgets step aside while this plays (FLOATS_HIDDEN_CSS).
    document.body.dataset.labIntro = "playing";
    const onKeyDown = (event) => {
      if (event.key === "Escape" || curtainExit) skip();
    };
    // The curtain leaves the header and the finder stripe usable: the moment
    // the visitor uses the page (a click, a scroll, a key), it rises.
    const onUse = () => skip();
    const onScroll = () => {
      if (window.scrollY > 4) skip();
    };
    window.addEventListener("keydown", onKeyDown);
    if (curtainExit) {
      window.addEventListener("pointerdown", onUse, { passive: true });
      window.addEventListener("wheel", onUse, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    const fallback = window.setTimeout(() => setPhase("done"), theme === "christmas" ? CHRISTMAS_FALLBACK_END_MS : FALLBACK_END_MS);
    return () => {
      delete document.body.dataset.labIntro;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onUse);
      window.removeEventListener("wheel", onUse);
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(followId);
      window.clearTimeout(fallback);
    };
  }, [curtainExit, path, replay, skip, theme]);

  useEffect(() => {
    if (phase === "done") delete document.body.dataset.labIntro;
  }, [phase]);

  const handleAnimationEnd = (event) => {
    // A replay's show is over when its progress bar fills.
    if (replay && event.animationName.includes("progress")) {
      onTimelineEnd?.();
      return;
    }
    if (event.target === event.currentTarget && event.animationName.includes("iris")) {
      setPhase("done");
    }
  };

  const handleCurtain = (event) => {
    if (event.target === event.currentTarget && event.animationName.includes("curtainUp")) setPhase("done");
  };

  // React hoists this into <head> once and keeps it; it only bites while
  // <body> carries the "playing" flag.
  const floatsHidden = (
    <style href="lab-intro-floats" precedence="default">
      {FLOATS_HIDDEN_CSS}
    </style>
  );

  if (phase === "done") return floatsHidden;

  const framed = curtainExit || replay;
  const rootClassName = [
    styles.root,
    christmas ? styles.christmas : "",
    framed ? styles.framed : "",
    paused ? styles.paused : "",
    phase === "skipping" && !framed ? styles.skipping : "",
  ]
    .filter(Boolean)
    .join(" ");

  const intro = (
    <div
      className={rootClassName}
      // The <head> guard hides [data-lab-intro] on reloads: a curtain carries
      // it on its frame instead, and a replay (asked for) not at all.
      data-lab-intro={framed ? undefined : ""}
      onAnimationEnd={handleAnimationEnd}
      onClick={skip}
      onTouchStart={skip}
      onWheel={skip}
      ref={rootRef}
    >
      <div aria-hidden="true" className={styles.grid} />
      <Molecule className={`${styles.molecule} ${styles.moleculeTop}`} />
      <Molecule className={`${styles.molecule} ${styles.moleculeBottom}`} />
      {PARTICLES.map((particle) => (
        <span
          aria-hidden="true"
          className={`${styles.particle} ${particle.red ? styles.particleRed : ""}`}
          key={`${particle.left}-${particle.top}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
      {christmas ? (
        <div aria-hidden="true" className={styles.snow}>
          {SNOW.map((flake, index) => (
            <i
              key={index}
              style={{ left: flake.left, width: flake.size, height: flake.size, animationDelay: flake.delay, animationDuration: flake.duration }}
            />
          ))}
        </div>
      ) : null}

      <div className={christmas ? styles.duo : styles.solo}>
      <div aria-hidden="true" className={styles.content}>
        <div className={styles.stage}>
          <svg className={styles.dial} fill="none" viewBox="0 0 400 400">
            <circle className={styles.ticks} cx="200" cy="200" r="186" />
            <circle className={styles.majorTicks} cx="200" cy="200" r="186" />
            <circle className={styles.ring} cx="200" cy="200" pathLength="1" r="150" />
            <circle className={styles.innerRing} cx="200" cy="200" r="112" />
            {SPOKES.map((spoke) => (
              <g key={`${spoke.x2}-${spoke.y2}`} style={{ "--d": `${spoke.delay}s` }}>
                <line className={styles.spoke} pathLength="1" x1={spoke.x1} x2={spoke.x2} y1={spoke.y1} y2={spoke.y2} />
                <circle className={styles.node} cx={spoke.x1} cy={spoke.y1} r="3" />
              </g>
            ))}
          </svg>

          <div className={styles.orbit}>
            {ORBIT_ICONS.map((Icon, index) => (
              <span
                className={styles.slot}
                key={index}
                style={{
                  "--a": `${(index * 360) / ORBIT_ICONS.length}deg`,
                  "--d": `${ORBIT_START_S + index * ORBIT_STAGGER_S}s`,
                }}
              >
                <span className={`${styles.badge} ${index % 2 ? "" : styles.badgeAccent}`}>
                  <Icon />
                </span>
              </span>
            ))}
          </div>

          <svg className={styles.flask} data-intro-flask="" fill="none" viewBox="0 -24 120 164">
            <defs>
              <clipPath id="lab-intro-flask-inside">
                <path d="M47 12V50L15 110Q10 124 25 126H95Q110 124 105 110L73 50V12Z" />
              </clipPath>
              <linearGradient id="lab-intro-liquid" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#d71920" />
                <stop offset="1" stopColor="#8f000c" />
              </linearGradient>
            </defs>
            <path className={styles.glass} d="M47 12V50L15 110Q10 124 25 126H95Q110 124 105 110L73 50V12Z" />
            <g clipPath="url(#lab-intro-flask-inside)">
              <g className={styles.liquid}>
                <rect fill="url(#lab-intro-liquid)" height="60" width="120" x="0" y="84" />
                <path
                  className={styles.wave}
                  d="M-120 84q7.5-5 15 0t15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0 15 0V92H-120Z"
                />
              </g>
            </g>
            {BUBBLES.map((bubble) => (
              <circle
                className={styles.bubble}
                cx={bubble.x}
                cy="118"
                key={`${bubble.x}-${bubble.delay}`}
                r={bubble.r}
                style={{ animationDelay: `${bubble.delay}s`, animationDuration: `${bubble.duration}s` }}
              />
            ))}
            <path className={styles.marks} d="M77 70h5M85 86h6M93 102h6" pathLength="1" />
            <path className={styles.outline} d="M47 12V50L15 110Q10 124 25 126H95Q110 124 105 110L73 50V12" pathLength="1" />
            <path className={styles.outline} d="M41 12H79" pathLength="1" />
            <path className={styles.glint} d="M43 64 26 96" pathLength="1" />
            {christmas ? (
              <g className={styles.flaskHat}>
                <path d="M44 9C46-6 58-16 72-15 84-14 94-6 98 6L92 9C88 2 82-2 77 0 78 4 79 7 79 9Z" fill="#c8102e" />
                <rect fill="#ffffff" height="8" rx="4" width="44" x="39" y="6" />
                <circle cx="96" cy="9" fill="#ffffff" r="5" />
              </g>
            ) : null}
          </svg>
        </div>

        {/* Christmas: the logo keeps its own colours on a white plate. */}
        <div className={christmas ? styles.plate : styles.brand}>
        <svg className={styles.logo} viewBox={INKARP_LOGO_VIEWBOX}>
          {INKARP_LOGO_PATHS.map((path, index) => (
            <path
              className={path.accent ? styles.logoAccent : styles.logoInk}
              d={path.d}
              fillRule="evenodd"
              key={path.d.slice(0, 24)}
              pathLength="1"
              style={{ "--d": `${1.25 + index * 0.06}s` }}
            />
          ))}
        </svg>
        <p className={styles.tagline}>Your Knowledge... Our Solution...!</p>
        </div>
        <span className={styles.progress}>
          <span />
        </span>
      </div>
      {christmas ? <ChristmasGreeting /> : null}
      </div>
      {christmas ? <div aria-hidden="true" className={styles.drift} /> : null}

      <button className={styles.skip} data-curtain-close="" onClick={skip} type="button">
        {replay ? (
          <>
            Close <LuX aria-hidden="true" />
          </>
        ) : (
          <>
            Skip intro <LuArrowRight aria-hidden="true" />
          </>
        )}
      </button>
    </div>
  );

  if (!curtainExit) {
    return (
      <>
        {floatsHidden}
        {intro}
      </>
    );
  }

  return (
    <>
      {floatsHidden}
      <div
        className={`${curtain.frame} ${phase === "skipping" ? curtain.autoNow : curtain.auto}`}
        data-lab-intro=""
        onAnimationEnd={handleCurtain}
        ref={frameRef}
        style={christmas ? { "--out": CHRISTMAS_OUT } : undefined}
      >
        {intro}
        <span aria-hidden="true" className={curtain.hem} />
        <span aria-hidden="true" className={curtain.frameTab}>
          <CurtainTab />
        </span>
      </div>
    </>
  );
}
