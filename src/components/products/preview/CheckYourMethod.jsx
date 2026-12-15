"use client";

import { useEffect, useRef, useState } from "react";
import { FiAlertCircle, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import styles from "./CheckYourMethod.module.css";

/**
 * Preview B, "Check your method". The hero's figures as a datasheet that
 * prints itself; and in place of the multiple-choice fit check, a method
 * check: set the speed and bath temperature your method needs and see them
 * on the instrument's own ranges, drawn to scale. Every range, line and note
 * is the page's own (technical specifications, the fit check's disclaimer);
 * the verdicts only say where your figure sits on those ranges.
 */

export function HeroDatasheet({ stats }) {
  if (!stats?.length) return null;
  return (
    <dl className={styles.sheet}>
      {stats.map((stat, index) => (
        <div className={styles.sheetRow} key={stat.label} style={{ "--i": index }}>
          <dt>{stat.label}</dt>
          <span aria-hidden="true" className={styles.leader} />
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

// A figure's place on a scale, 0–100 %.
const at = (value, scale) => `${((value - scale.min) / (scale.max - scale.min)) * 100}%`;

function Scale({ scale, lanes, marker, markerWidth = 0, marks = [] }) {
  return (
    <div className={styles.scale}>
      {lanes.map((lane) => (
        <div className={styles.lane} key={lane.key}>
          <span className={styles.laneName}>{lane.name}</span>
          <div className={styles.track}>
            <span className={`${styles.band} ${styles[lane.tone]}`} style={{ left: at(lane.from, scale), width: `calc(${at(lane.to, scale)} - ${at(lane.from, scale)})` }}>
              <span className={styles.bandLabel}>
                {lane.from}–{lane.to} {scale.unit}
              </span>
            </span>
          </div>
        </div>
      ))}
      <div className={styles.ruler}>
        {scale.ticks.map((tick) => (
          <span className={styles.tick} key={tick} style={{ left: at(tick, scale) }}>
            {tick}
          </span>
        ))}
        <span className={styles.unit}>{scale.unit}</span>
      </div>
      {/* Over the lanes only, so a figure sits at its place on the track. */}
      <div className={styles.overlay}>
        {marks.map((mark) => (
          <span className={styles.mark} key={mark.label} style={{ left: at(mark.value, scale) }}>
            <span>{mark.label}</span>
          </span>
        ))}
        <span className={styles.marker} style={{ left: at(marker, scale) }} />
        {markerWidth ? (
          <span
            className={styles.accuracy}
            style={{ left: at(marker, scale), width: `${(markerWidth * 2 * 100) / (scale.max - scale.min)}%` }}
          />
        ) : null}
      </div>
    </div>
  );
}

function Verdict({ ok, children }) {
  return (
    <p className={styles.verdict} data-ok={ok ? "" : undefined}>
      {ok ? <FiCheckCircle aria-hidden="true" /> : <FiAlertCircle aria-hidden="true" />}
      {children}
    </p>
  );
}

const SPEED_SCALE = { min: 0, max: 300, unit: "rpm", ticks: [0, 50, 100, 150, 200, 250, 300] };
const TEMP_SCALE = { min: 0, max: 260, unit: "°C", ticks: [0, 50, 100, 150, 200, 250] };

export function MethodCheck({ productName, speed, temperature, accuracy, overheat, disclaimer }) {
  const rootRef = useRef(null);
  const [shown, setShown] = useState(false);
  const [rpm, setRpm] = useState(150);
  const [celsius, setCelsius] = useState(60);
  const [medium, setMedium] = useState("water");

  // The bands grow in the first time the check comes on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  if (!speed && !temperature) return null;

  const speedOk = speed ? rpm >= speed.min && rpm <= speed.max : true;
  const range = temperature?.[medium];
  const tempOk = range ? celsius >= range[0] && celsius <= range[1] : true;
  const otherMedium = medium === "water" ? "oil" : "water";
  const otherRange = temperature?.[otherMedium];
  const otherOk = otherRange ? celsius >= otherRange[0] && celsius <= otherRange[1] : false;

  let tempVerdict = `Within the ${medium} range (${range?.[0]}–${range?.[1]} °C)`;
  if (!tempOk) {
    tempVerdict = otherOk
      ? `Outside the ${medium} range (${range?.[0]}–${range?.[1]} °C); within the ${otherMedium} range (${otherRange[0]}–${otherRange[1]} °C)`
      : `Outside the ${medium} range (${range?.[0]}–${range?.[1]} °C)`;
  }

  return (
    <section className={styles.check} data-shown={shown ? "" : undefined} id="suitability" ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <p className={styles.eyebrow}>
          <span aria-hidden="true" />
          Method check
        </p>
        <h2 className={styles.title}>Will the {productName} run your method?</h2>
        <p className={styles.description}>Set the rotation speed and bath temperature your method needs. They are placed on the ranges in the technical specifications, drawn to scale.</p>

        <div className={styles.panel}>
          {speed ? (
            <div className={styles.row}>
              <div className={styles.rowHead}>
                <label className={styles.label} htmlFor="method-rpm">
                  Rotation speed
                </label>
                <output className={styles.value} htmlFor="method-rpm">
                  {rpm} rpm
                </output>
              </div>
              <input className={styles.slider} id="method-rpm" max={SPEED_SCALE.max} min={SPEED_SCALE.min} onChange={(event) => setRpm(Number(event.target.value))} step={5} type="range" value={rpm} />
              <Scale lanes={[{ key: "speed", name: "Speed range", from: speed.min, to: speed.max, tone: "red" }]} marker={rpm} scale={SPEED_SCALE} />
              <Verdict ok={speedOk}>{speedOk ? `Within the speed range (${speed.min}–${speed.max} rpm)` : `Outside the speed range (${speed.min}–${speed.max} rpm)`}</Verdict>
              <p className={styles.source}>Speed Range: {speed.text}</p>
            </div>
          ) : null}

          {temperature ? (
            <div className={styles.row}>
              <div className={styles.rowHead}>
                <label className={styles.label} htmlFor="method-temp">
                  Bath temperature
                </label>
                <div aria-label="Bath liquid" className={styles.toggle} role="radiogroup">
                  {["water", "oil"].map((option) => (
                    <button aria-checked={medium === option} key={option} onClick={() => setMedium(option)} role="radio" type="button">
                      {option === "water" ? "Water" : "Oil"}
                    </button>
                  ))}
                </div>
                <output className={styles.value} htmlFor="method-temp">
                  {celsius} °C
                </output>
              </div>
              <input className={styles.slider} id="method-temp" max={TEMP_SCALE.max} min={TEMP_SCALE.min} onChange={(event) => setCelsius(Number(event.target.value))} step={1} type="range" value={celsius} />
              <Scale
                lanes={[
                  temperature.water && { key: "water", name: "Water", from: temperature.water[0], to: temperature.water[1], tone: "blue" },
                  temperature.oil && { key: "oil", name: "Oil", from: temperature.oil[0], to: temperature.oil[1], tone: "amber" },
                ].filter(Boolean)}
                marker={celsius}
                markerWidth={accuracy?.value ?? 0}
                marks={overheat ? [{ label: `Overheat protection ${overheat.text}`, value: overheat.value }] : []}
                scale={TEMP_SCALE}
              />
              <Verdict ok={tempOk}>{tempVerdict}</Verdict>
              <p className={styles.source}>
                Temperature Range: {temperature.text}
                {accuracy ? ` · Control Accuracy: ${accuracy.text}` : ""}
                {overheat ? ` · Overheat Protection: ${overheat.text}` : ""}
              </p>
            </div>
          ) : null}

          <div className={styles.summary} data-ok={speedOk && tempOk ? "" : undefined}>
            <p className={styles.summaryLine}>
              Your method: <strong>{rpm} rpm</strong> · <strong>{celsius} °C</strong> in {medium}
            </p>
            <p className={styles.summaryVerdict}>{speedOk && tempOk ? "Inside the published ranges" : "Outside a published range"}</p>
            <a className={styles.summaryLink} href="#booking">
              Discuss your method with Inkarp <FiArrowRight aria-hidden="true" />
            </a>
          </div>
          {disclaimer ? <p className={styles.disclaimer}>{disclaimer}</p> : null}
        </div>
      </div>
    </section>
  );
}
