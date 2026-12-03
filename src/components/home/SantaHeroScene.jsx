"use client";

import { useEffect, useRef } from "react";
import { DexterSanta } from "./DexterSanta";
import styles from "./SantaHeroScene.module.css";

// The middle of Dexter's head, Santa hat included, in the bust picture
// (fractions of its width and height): the point the zoom flies into.
const HEAD = { x: 0.55, y: 0.235 };
// How far the visitor scrolls while the scene plays, as a share of the screen
// height. The last 100% of it is the next section sliding up over the scene.
const RUNWAY_VH = 220;

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const lerp = (from, to, t) => from + (to - from) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Layout position of `el` inside `ancestor`, ignoring transforms. */
function offsetWithin(el, ancestor) {
  let left = 0;
  let top = 0;
  let node = el;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return { left, top };
}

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

// Snow for the night sky the scene turns into: across (%), size (px), delay, speed.
const SNOW = (() => {
  const rand = scatter(1225);
  return Array.from({ length: 44 }, () => ({
    left: `${(rand() * 100).toFixed(1)}%`,
    size: Number((2 + rand() * 5).toFixed(1)),
    delay: `${(-rand() * 9).toFixed(2)}s`,
    duration: `${(6 + rand() * 6).toFixed(2)}s`,
  }));
})();

/**
 * Christmas homepage hero (on /christmas-preview only): Dexter in a Santa hat
 * waves from the
 * corner of the hero video and greets the visitor. On scroll the hero shrinks
 * back and fades into a snowy night while Dexter grows towards the visitor
 * until his face fills the screen, "Merry Christmas from Team Inkarp" appears,
 * and the next section slides up over it. Scrolling back plays it in reverse.
 */
export default function SantaHeroScene({ hero, children }) {
  const sceneRef = useRef(null);
  const stageRef = useRef(null);
  const santaRef = useRef(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    const santa = santaRef.current;
    if (!scene || !stage || !santa) return undefined;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    // The homepage's travelling sample would float over the night sky.
    const traveller = document.querySelector("[data-flask-traveller]");
    let start = null;
    let frame = 0;

    // Where Dexter waves from: the bottom-right corner of the hero video.
    const measure = () => {
      const panel = stage.querySelector("[data-hero-media]");
      if (!panel) return;
      const { left, top } = offsetWithin(panel, stage);
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      const size = clamp(width * 0.36, 96, 250);
      start = { size, left: left + width * 0.985 - size, top: top + height - size };
      santa.style.width = `${size}px`;
      santa.style.setProperty("--santa-size", `${size}px`);
    };

    const update = () => {
      frame = 0;
      if (!start) measure();
      if (!start) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const stageHeight = stage.offsetHeight;
      // A hero taller than the screen pins once its bottom reaches the screen's.
      const stickyTop = Math.min(0, vh - stageHeight);
      stage.style.top = `${stickyTop}px`;
      scene.style.setProperty("--sticky-top", `${stickyTop}px`);

      const runway = scene.offsetHeight - stageHeight;
      const progress = still.matches ? 0 : clamp((stickyTop - scene.getBoundingClientRect().top) / runway);

      const heroOut = clamp((progress - 0.02) / 0.4);
      const night = clamp((progress - 0.05) / 0.3);
      const bubble = 1 - clamp((progress - 0.05) / 0.16);
      const greet = clamp((progress - 0.36) / 0.16);
      const zoom = easeInOut(clamp((progress - 0.03) / 0.5));

      scene.style.setProperty("--hero-out", heroOut.toFixed(4));
      scene.style.setProperty("--night", night.toFixed(4));
      scene.style.setProperty("--bubble", bubble.toFixed(4));
      scene.style.setProperty("--greet", greet.toFixed(4));
      if (traveller) traveller.style.visibility = night > 0.1 ? "hidden" : "";

      // Fly Dexter from his corner to the middle of the screen while he grows
      // until his head and hat fill most of it (leaving room for the greeting
      // below), then keep pushing in slowly while the greeting holds.
      const endSize = Math.min(vh * 1.3, vw * 2);
      const drift = 1 + 0.12 * clamp((progress - 0.53) / 0.47);
      const size = lerp(start.size, endSize, zoom) * drift;
      const headX = lerp(start.left + HEAD.x * start.size, vw / 2 - stage.getBoundingClientRect().left, zoom);
      const headY = lerp(start.top + HEAD.y * start.size, vh * 0.4 - stickyTop, zoom);
      const x = headX - HEAD.x * size;
      const y = headY - HEAD.y * size;
      santa.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(size / start.size).toFixed(4)})`;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const remeasure = () => {
      start = null;
      schedule();
    };

    const observer = new ResizeObserver(remeasure);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    still.addEventListener("change", remeasure);
    schedule();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      still.removeEventListener("change", remeasure);
      if (frame) window.cancelAnimationFrame(frame);
      if (traveller) traveller.style.visibility = "";
    };
  }, []);

  return (
    <>
      <div className={styles.scene} data-santa-scene="" data-scroll-skip="" ref={sceneRef}>
        <div className={styles.stage} ref={stageRef}>
          <div className={styles.hero}>{hero}</div>

          <div aria-hidden="true" className={styles.night}>
            <div className={styles.view}>
              {SNOW.map((flake, index) => (
                <i
                  key={index}
                  style={{ left: flake.left, width: flake.size, height: flake.size, animationDelay: flake.delay, animationDuration: flake.duration }}
                />
              ))}
            </div>
          </div>

          <div className={styles.santa} ref={santaRef}>
            <div className={styles.wave}>
              <DexterSanta hatClassName={styles.hat} imageClassName={styles.bust} priority />
              <p aria-hidden="true" className={styles.bubble}>
                <span>Merry Christmas</span> from Team Inkarp
              </p>
            </div>
          </div>

          <div className={styles.greetingView}>
            <p className={styles.greeting}>
              <span className={styles.greetingMain}>Merry Christmas</span>
              <span className={styles.greetingFrom}>from Team Inkarp</span>
            </p>
          </div>
        </div>
        <div aria-hidden="true" className={styles.runway} style={{ height: `${RUNWAY_VH}vh` }} />
      </div>

      {/* The rest of the page slides up over the scene's last screen. */}
      <div className={styles.next}>{children}</div>
    </>
  );
}
