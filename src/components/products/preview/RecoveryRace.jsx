"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiPlay, FiRotateCcw } from "react-icons/fi";
import styles from "./RecoveryRace.module.css";

/**
 * Preview C, "Recovery race". The hero's figures in tiles that fill like a
 * receiving flask; and in place of the solvent calculator, the page's own
 * evaporation performance figures as a race: four graduated cylinders, one
 * per solvent, filling at their published rates (L/h) while a stopwatch runs
 * an hour in a few seconds. Then your own batch: pick a solvent and a volume
 * and see how long it takes at that rate. All figures and notes are the
 * page's own (performance metrics, body lines, disclaimer); the batch time is
 * your volume divided by the published rate.
 */

export function HeroFillTiles({ stats }) {
  if (!stats?.length) return null;
  return (
    <dl className={styles.tiles}>
      {stats.map((stat, index) => (
        <div className={styles.tile} key={stat.label} style={{ "--i": index }}>
          <span aria-hidden="true" className={styles.tileFill} />
          <dt className={styles.tileLabel}>{stat.label}</dt>
          <dd className={styles.tileValue}>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const RATE = /(\d+(?:\.\d+)?)\s*L\s*\/\s*h/i;
const HOUR_MS = 6000;

const formatTime = (hours) => {
  const minutes = Math.round(hours * 60);
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
};

// `performance` (the page's performance section) is renamed `data` here so
// the browser's performance.now() is not shadowed.
export function RaceSection({ performance: data }) {
  const solvents = useMemo(
    () =>
      (data?.metrics ?? [])
        .map((metric) => ({ ...metric, rate: Number(metric.value.match(RATE)?.[1]) }))
        .filter((metric) => metric.rate > 0),
    [data],
  );
  const capacity = Math.ceil(Math.max(0, ...solvents.map((s) => s.rate))) + 1;
  const rootRef = useRef(null);
  const frameRef = useRef(0);
  const [solvent, setSolvent] = useState(solvents[0]?.label ?? "");
  const [volume, setVolume] = useState(2);
  const [batch, setBatch] = useState(null);

  // One run: an hour for every solvent, or your batch for one. Each frame
  // writes the progress into CSS variables and the readouts, not React state.
  // `at` paints one moment without running (0: empty, ready to start).
  const run = useCallback(
    (mode, at = null) => {
      const root = rootRef.current;
      if (!root) return;
      cancelAnimationFrame(frameRef.current);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pick = mode?.solvent ? solvents.find((s) => s.label === mode.solvent) : null;
      const hours = pick ? mode.volume / pick.rate : 1;
      const duration = pick ? Math.min(7000, Math.max(2500, hours * HOUR_MS)) : HOUR_MS;
      const cylinders = [...root.querySelectorAll("[data-cylinder]")];
      const clockText = root.querySelector("[data-clock]");
      const paint = (t) => {
        root.style.setProperty("--turns", String(hours * t));
        for (const cylinder of cylinders) {
          const rate = Number(cylinder.dataset.rate);
          const own = !pick || cylinder.dataset.label === pick.label;
          const litres = own ? Math.min(rate * hours * t, pick ? mode.volume : rate) : 0;
          cylinder.style.setProperty("--level", String(litres / capacity));
          cylinder.toggleAttribute("data-dim", Boolean(pick && !own));
          cylinder.querySelector("[data-litres]").textContent = `${litres.toFixed(1)} L`;
        }
        const minutes = hours * 60 * t;
        clockText.textContent = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;
      };
      if (at != null || reduced) {
        paint(at ?? 1);
        return;
      }
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        paint(t);
        if (t < 1) frameRef.current = requestAnimationFrame(tick);
      };
      paint(0);
      frameRef.current = requestAnimationFrame(tick);
    },
    [capacity, solvents],
  );

  // The hour race runs by itself the first time the section comes on screen;
  // until then the cylinders wait empty (the server HTML shows the hour's
  // result, as does reduced motion).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) run(null, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run(null);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [run]);

  if (!solvents.length) return null;
  const picked = solvents.find((s) => s.label === solvent) ?? solvents[0];
  const hours = volume > 0 ? volume / picked.rate : 0;
  const basis = data.body?.find((line) => /based on|ΔT/i.test(line));
  const intro = data.body?.[0];
  const ticks = Array.from({ length: capacity + 1 }, (_, litres) => litres);

  return (
    <section className={styles.race} id="calculator" ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <p className={styles.eyebrow}>
          <span aria-hidden="true" />
          {data.eyebrow}
        </p>
        <h2 className={styles.title}>{data.title}</h2>
        {intro ? <p className={styles.description}>{intro}</p> : null}

        <div className={styles.stage}>
          <div className={styles.clock}>
            <svg aria-hidden="true" className={styles.dial} viewBox="0 0 120 120">
              <circle cx="60" cy="60" fill="#fff" r="52" stroke="#161616" strokeWidth="3" />
              {Array.from({ length: 12 }, (_, i) => (
                <line key={i} stroke="#161616" strokeWidth={i % 3 === 0 ? 3 : 1.5} transform={`rotate(${i * 30} 60 60)`} x1="60" x2="60" y1="12" y2={i % 3 === 0 ? 22 : 18} />
              ))}
              <rect fill="#161616" height="8" rx="2" width="14" x="53" y="0" />
              <g className={styles.hand}>
                <line stroke="#be0010" strokeLinecap="round" strokeWidth="3" x1="60" x2="60" y1="64" y2="18" />
              </g>
              <circle cx="60" cy="60" fill="#be0010" r="4.5" />
            </svg>
            <p className={styles.clockText}>
              <span data-clock="">01:00</span>
              <small>h : min</small>
            </p>
            <button className={styles.again} onClick={() => (batch ? run(batch) : run(null))} type="button">
              <FiRotateCcw aria-hidden="true" /> Run again
            </button>
          </div>

          <div className={styles.cylinders}>
            <div aria-hidden="true" className={styles.scale}>
              {ticks.map((litres) => (
                <span key={litres} style={{ bottom: `${(litres / capacity) * 100}%` }}>
                  {litres % 2 === 0 ? `${litres} L` : ""}
                </span>
              ))}
            </div>
            {solvents.map((s) => (
              <figure className={styles.cylinder} data-cylinder="" data-label={s.label} data-rate={s.rate} key={s.label} style={{ "--level": s.rate / capacity }}>
                <div className={styles.glass}>
                  {ticks.slice(1).map((litres) => (
                    <span aria-hidden="true" className={styles.grad} key={litres} style={{ bottom: `${(litres / capacity) * 100}%` }} />
                  ))}
                  <span aria-hidden="true" className={styles.liquid} />
                  <span className={styles.litres} data-litres="">
                    {s.rate.toFixed(1)} L
                  </span>
                </div>
                <figcaption>
                  <strong>{s.label}</strong>
                  <span>{s.value}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className={styles.batch}>
          <p className={styles.batchTitle}>Your batch</p>
          <div className={styles.batchControls}>
            <div aria-label="Solvent" className={styles.chips} role="radiogroup">
              {solvents.map((s) => (
                <button aria-checked={s.label === picked.label} key={s.label} onClick={() => setSolvent(s.label)} role="radio" type="button">
                  {s.label}
                </button>
              ))}
            </div>
            <label className={styles.volume}>
              <span>Volume to evaporate</span>
              <input max={capacity - 1} min={0.1} onChange={(event) => setVolume(Math.min(capacity - 1, Math.max(0, Number(event.target.value))))} step={0.1} type="number" value={volume} />
              <span>L</span>
            </label>
            <button
              className={styles.runBatch}
              disabled={!(volume > 0)}
              onClick={() => {
                const next = { solvent: picked.label, volume };
                setBatch(next);
                run(next);
              }}
              type="button"
            >
              <FiPlay aria-hidden="true" /> Run my batch
            </button>
          </div>
          {volume > 0 ? (
            <p aria-live="polite" className={styles.batchResult}>
              {volume} L of {picked.label.toLowerCase()} at {picked.value}: <strong>about {formatTime(hours)}</strong>
            </p>
          ) : null}
        </div>

        {basis ? <p className={styles.note}>{basis}</p> : null}
        {data.disclaimer ? <p className={styles.disclaimer}>{data.disclaimer}</p> : null}
      </div>
    </section>
  );
}
