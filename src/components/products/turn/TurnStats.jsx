"use client";

import { useEffect, useRef } from "react";
import { clamp01, sectionProgress, useReducedMotion, useScrollFrame } from "@/components/our-story-preview/motion";
import { buildRingParts, ringPoints, TAU } from "./models/kit";
import { createTurnRenderer } from "./turnRenderer";
import { loadTurnModel } from "./turnModels";
import styles from "./Turn.module.css";

const DEG = Math.PI / 180;
// The front view holds for this share of the scroll at the start and the end.
const HOLD = 0.05;
const NUMBER = /(\d+(?:\.\d+)?)/;

/**
 * The layouts of the key figures round the turning model.
 * ring: the turntable ring's radius, as a multiple of how far the model reaches from its axis.
 * frame: the radius the camera frames, as a multiple of the model's bounds, [phone, wider screens].
 * tilt: camera elevation in degrees, [at the start, extra at half a turn].
 */
const DESIGNS = {
  // A (live): the figures ride round on the ring; the one at the front grows and lights up.
  ring: { ring: 1.75, frame: [1.625, 0.975], tilt: [21, 6] },
  // D (demo): every figure stays on a board either side; numbered marks ride the ring and light their card at the front.
  board: { ring: 1.35, frame: [1.475, 1.275], tilt: [22, 4] },
};

const pad = (number) => String(number).padStart(2, "0");

// Count a figure's digits up from zero (the words never change).
function countUp(element) {
  const digits = [...(element?.querySelectorAll("[data-to]") ?? [])];
  if (!digits.length) return;
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - start) / 700);
    const eased = 1 - (1 - t) ** 3;
    digits.forEach((digit) => {
      digit.textContent = (Number(digit.dataset.to) * eased).toFixed(Number(digit.dataset.places));
    });
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function Figure({ value }) {
  return String(value)
    .split(NUMBER)
    .map((part, index) =>
      NUMBER.test(part) ? (
        <span data-places={part.split(".")[1]?.length ?? 0} data-to={part} key={index}>
          {part}
        </span>
      ) : (
        part
      )
    );
}

/**
 * A product page's key figures (the stats bar) as a 360° stage: the
 * product's drawn 3D model (turnModels.js), pinned while the page scrolls,
 * turns a full circle from the front, and the figures move with it. The
 * figure the turn has reached is the highlighted card and counts up. With
 * reduced motion a slider turns it. Until the model has loaded, and without
 * WebGL, the figures show as a plain grid.
 */
export default function TurnStats({ design = "ring", model, title, intro, note, stats }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const fitRef = useRef(null);
  const degreesRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const activeRef = useRef(-1);
  const reduced = useReducedMotion();
  const layout = DESIGNS[design] ?? DESIGNS.ring;
  const count = stats.length;

  const boxOf = (element) => {
    const canvas = canvasRef.current?.getBoundingClientRect();
    const box = element?.getBoundingClientRect();
    if (!canvas || !box || !canvas.width || !canvas.height) return null;
    return { x: box.left - canvas.left, y: box.top - canvas.top, w: box.width, h: box.height, stageW: canvas.width, stageH: canvas.height };
  };

  // Each card on its mark on the ring (ring), or each numbered mark on it (board).
  const rideRing = (items, screen, yaw, { stem }) => {
    items.forEach((item, index) => {
      const spot = screen[index];
      if (!spot) return;
      // 1 at the front of the ring, -1 at the back.
      const facing = Math.cos(yaw - (index / count) * TAU);
      const near = (facing + 1) / 2;
      const shift = stem ? "translate(-50%, 12px)" : "translate(-50%, -50%)";
      const scale = stem ? 0.72 + 0.3 * near : 0.82 + 0.22 * near;
      item.style.transform = `translate3d(${spot.x.toFixed(1)}px, ${spot.y.toFixed(1)}px, 0) ${shift} scale(${scale.toFixed(3)})`;
      item.style.opacity = (0.42 + 0.58 * near ** 1.4).toFixed(3);
      // The ones behind go under the model.
      item.style.zIndex = facing < -0.15 ? "0" : String(2 + Math.round(near * 10));
    });
  };

  // Draw the model at turn t (0–1) and lay the figures out for it.
  const place = (t) => {
    const section = sectionRef.current;
    const renderer = rendererRef.current;
    const scene = sceneRef.current;
    if (!section || !renderer || !scene) return;
    const narrow = window.innerWidth < 768;
    const yaw = t * TAU;
    const fit = boxOf(fitRef.current);
    const frame = fit ? { x: fit.x / fit.stageW, y: fit.y / fit.stageH, w: fit.w / fit.stageW, h: fit.h / fit.stageH } : undefined;
    renderer.draw({ yaw, elevation: (layout.tilt[0] + layout.tilt[1] * Math.sin(Math.PI * t)) * DEG, frame, radius: scene.radius * layout.frame[narrow ? 0 : 1] });

    const items = [...section.querySelectorAll("[data-stat]")];
    const marks = [...section.querySelectorAll("[data-mark]")];
    const screen = renderer.project(scene.points);
    if (design === "board") rideRing(marks, screen, yaw, { stem: false });
    else rideRing(items, screen, yaw, { stem: true });

    const active = ((Math.round(t * count) % count) + count) % count;
    items.forEach((item, index) => item.toggleAttribute("data-active", index === active));
    marks.forEach((mark, index) => mark.toggleAttribute("data-active", index === active));
    if (active !== activeRef.current) {
      if (activeRef.current !== -1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) countUp(items[active]);
      activeRef.current = active;
    }
    if (degreesRef.current) degreesRef.current.textContent = `${Math.round(t * 360)}°`;
  };

  const paint = (progress) => {
    const t = clamp01((progress - HOLD) / (1 - 2 * HOLD));
    sectionRef.current?.toggleAttribute("data-started", t > 0.01);
    place(t);
  };

  // Load the model, then set the stage up.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas || !count) return undefined;
    let cancelled = false;
    let stop = () => {};
    loadTurnModel(model)
      .then((built) => {
        if (cancelled) return;
        const renderer = built ? createTurnRenderer(canvas, [...built.parts, ...buildRingParts(built.footprint * layout.ring, count)], built.bounds, built.shadow) : null;
        if (!renderer) {
          section.dataset.state = "fallback";
          return;
        }
        rendererRef.current = renderer;
        sceneRef.current = { radius: built.bounds.radius, points: ringPoints(built.footprint * layout.ring, count) };
        section.dataset.state = "ready";
        const head = section.querySelector("[data-head]");
        const redraw = () => {
          // How far the stage scrolls up before it pins, where a layout lets the heading scroll away (board on a phone).
          if (head) section.style.setProperty("--head-h", `${head.offsetTop + head.offsetHeight + 8}px`);
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            place(Number(section.querySelector("[data-turn-slider]")?.value ?? 0) / 360);
          } else {
            paint(sectionProgress(section));
          }
        };
        redraw();
        const observer = new ResizeObserver(redraw);
        observer.observe(canvas);
        stop = () => {
          observer.disconnect();
          renderer.dispose();
        };
      })
      .catch(() => {
        if (!cancelled) section.dataset.state = "fallback";
      });
    return () => {
      cancelled = true;
      stop();
      rendererRef.current = null;
      sceneRef.current = null;
      delete section.dataset.state;
      section.style.removeProperty("--head-h");
      section.querySelectorAll("[data-stat], [data-mark]").forEach((item) => item.removeAttribute("style"));
    };
    // place and paint only read refs and props that never change here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useScrollFrame(sectionRef, paint, sectionProgress);

  // Reduced motion is only known after hydration, when a first scroll frame
  // may already have run: stand the model at the slider's angle.
  useEffect(() => {
    if (!reduced) return;
    sectionRef.current?.removeAttribute("data-started");
    place(Number(sectionRef.current?.querySelector("[data-turn-slider]")?.value ?? 0) / 360);
    // place only reads refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  if (!count) return null;

  return (
    <section aria-label={title ?? "Key figures"} className={styles.turn} data-design={design} ref={sectionRef} style={{ "--travel": `${Math.max(150, count * 30)}vh` }}>
      <div className={styles.stage}>
        <div aria-hidden="true" className={styles.backdrop} />
        <canvas aria-hidden="true" className={styles.canvas} ref={canvasRef} />
        <div aria-hidden="true" className={styles.fit} ref={fitRef} />

        <div className={styles.stageHead} data-head>
          <div>
            {title ? <p className={styles.eyebrow}>{title}</p> : null}
            <p aria-hidden="true" className={`${styles.eyebrow} ${styles.only3d}`}>
              360° view
            </p>
            {intro ? <p className={styles.intro}>{intro}</p> : null}
            {note ? <p className={styles.statsNote}>{note}</p> : null}
          </div>
          {reduced ? null : (
            <p aria-hidden="true" className={`${styles.hint} ${styles.only3d}`}>
              Scroll to turn it round
            </p>
          )}
        </div>

        {design === "board" ? (
          <ol aria-hidden="true" className={styles.marks}>
            {stats.map((stat, index) => (
              <li className={styles.mark} data-mark key={`${stat.label}-${index}`}>
                <span className={styles.markIndex}>{pad(index + 1)}</span>
              </li>
            ))}
          </ol>
        ) : null}

        <ol className={styles.figures}>
          {stats.map((stat, index) => (
            <li className={styles.stat} data-stat key={`${stat.label}-${index}`}>
              <span className={styles.statIndex}>{pad(index + 1)}</span>
              <span className={styles.statValue}>
                <Figure value={stat.value} />
              </span>
              {stat.label ? <span className={styles.statLabel}>{stat.label}</span> : null}
            </li>
          ))}
        </ol>

        <div className={`${styles.stageFoot} ${styles.only3d}`}>
          <span className={styles.degrees} ref={degreesRef}>
            0°
          </span>
          {reduced ? (
            <label className={styles.manual}>
              <span>Turn the model</span>
              <input data-turn-slider defaultValue={0} max={360} min={0} onInput={(event) => place(Number(event.currentTarget.value) / 360)} step={1} type="range" />
            </label>
          ) : null}
          <p className={styles.note}>Drawn 3D model based on the product photo, not a photograph. Product details may vary.</p>
        </div>
      </div>
      <div aria-hidden="true" className={styles.travel} />
    </section>
  );
}
