"use client";

import { useRef, useState } from "react";
import { useRevealRoot } from "@/components/our-story-preview/motion";
import LeadCaptureForm from "@/components/products/sections/LeadCaptureForm";
import SectionHeader from "@/components/products/sections/SectionHeader";
import CarouselTopView from "./CarouselTopView";
import styles from "./TurnTheCarousel.module.css";

/**
 * The page's two planners (Tube Volume and Configuration Selector,
 * Temperature and Cooling Planner) as working tools on the page's own ranges:
 * the tube types' volumes, the heating range, the reservoir's cooling and the
 * temperature accuracy, all from the technical specifications. Same section
 * ids, words and "Email my configuration" form as the live planners; the
 * answers go into the form's summary.
 */

const fmt = (value) => (Number.isInteger(value) ? String(value) : value.toFixed(1));
const SUBMIT = "Email my configuration to Inkarp";
const thanks = (name) =>
  `Thank you${name ? `, ${name}` : ""}. Your configuration has been sent to our team. We will reach out with a complete setup quotation shortly.`;

function PlannerShell({ planner, children, aside }) {
  const rootRef = useRef(null);
  useRevealRoot(rootRef);
  return (
    <section className={styles.planner} id={planner.sectionId} ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <SectionHeader description={planner.description} eyebrow={planner.eyebrow} lead={planner.lead} title={planner.title} />
        <div className={styles.plannerGrid}>
          <div className={styles.plannerControls} data-reveal="">
            {children}
          </div>
          <div className={styles.plannerAside} data-reveal="">
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Tube volume: one slider, twelve tubes filling to the same mark. */
export function TubeSelector({ planner, ranges, productName }) {
  const tubes = ranges.tubes;
  const option = planner.options?.[0] ?? {};
  const min = Math.min(...tubes.map((tube) => tube.min));
  const max = Math.max(...tubes.map((tube) => tube.max));
  const [volume, setVolume] = useState(Math.min(max, Math.max(min, 10)));
  if (!tubes.length) return null;

  const fits = tubes.filter((tube) => volume >= tube.min && volume <= tube.max);
  const verdict =
    fits.length > 1
      ? `${fmt(volume)} mL fits both: ${fits.map((tube) => `${tube.name.toLowerCase()} (${tube.text})`).join(" and ")}.`
      : fits.length === 1
        ? `${fits[0].name} (${fits[0].text}) fit ${fmt(volume)} mL.`
        : `${fmt(volume)} mL is outside both tube types.`;
  const total = `Across all ${ranges.positions} positions: ${fmt(volume * ranges.positions)} mL per run.`;
  const ticks = Array.from({ length: Math.floor(max / 5) + 1 }, (_, index) => index * 5);

  return (
    <PlannerShell
      aside={
        <div className={styles.rack} style={{ "--level": volume / max }}>
          <div aria-hidden="true" className={styles.ruler}>
            {ticks.map((tick) => (
              <span className={styles.rulerTick} key={tick} style={{ bottom: `${(tick / max) * 100}%` }}>
                {tick}
              </span>
            ))}
            {tubes.map((tube) => (
              <span
                className={styles.rulerBand}
                data-on={fits.includes(tube) ? "" : undefined}
                key={tube.name}
                style={{ bottom: `${(tube.min / max) * 100}%`, height: `${((tube.max - tube.min) / max) * 100}%` }}
              >
                <span>{tube.name}</span>
              </span>
            ))}
          </div>
          <ol aria-hidden="true" className={styles.rackTubes}>
            {Array.from({ length: ranges.positions }, (_, index) => (
              <li key={index} style={{ "--i": index }}>
                <span className={styles.rackLiquid} />
                <span className={styles.rackBar} />
              </li>
            ))}
          </ol>
          <p className={styles.rackCaption}>mL, all {ranges.positions} positions at once</p>
        </div>
      }
      planner={planner}
    >
      <label className={styles.controlLabel} htmlFor={`${planner.sectionId}-volume`}>
        {option.title}
        {option.hint ? <span>{option.hint}</span> : null}
      </label>
      <div className={styles.readout}>
        <output htmlFor={`${planner.sectionId}-volume`}>{fmt(volume)}</output>
        <span>mL</span>
      </div>
      <input
        className={styles.slider}
        id={`${planner.sectionId}-volume`}
        max={max}
        min={min}
        onChange={(event) => setVolume(Number(event.target.value))}
        step="0.5"
        type="range"
        value={volume}
      />
      <div aria-live="polite" className={styles.verdict}>
        <p className={styles.verdictMain}>{verdict}</p>
        <p>{total}</p>
      </div>
      <LeadCaptureForm
        className="mt-6"
        formType="setup-configurator"
        productName={productName}
        submitLabel={SUBMIT}
        successMessage={thanks}
        summary={`1. ${option.title}\n   -> ${fmt(volume)} mL\n   = ${verdict} ${total}`}
        triggerLabel={planner.ctaLabel ?? SUBMIT}
      />
    </PlannerShell>
  );
}

/* Temperature: a slider on the instrument's own temperature scale. */
// "Ambient" has no figure on the page: the scale marks it without a number,
// and a setting near it reads as "around ambient".
const AMBIENT = 20;
const AMBIENT_BAND = [15, 30];

export function TemperaturePlanner({ planner, ranges, productName }) {
  const { coolMin, sustainedMax, briefMax, accuracy } = ranges;
  const [target, duration] = planner.options ?? [];
  // The third "choice" in the page's list is the hint's words, not a choice.
  const durations = String(duration?.choices ?? "")
    .split(";")
    .map((choice) => choice.trim())
    .filter(Boolean)
    .slice(0, 2);
  const [temperature, setTemperature] = useState(80);
  const [hold, setHold] = useState(durations[0] ?? "");
  if (coolMin == null || sustainedMax == null || briefMax == null) return null;

  const span = briefMax - coolMin;
  const at = (value) => `${((value - coolMin) / span) * 100}%`;
  const zone =
    temperature < AMBIENT_BAND[0] ? "cold" : temperature <= AMBIENT_BAND[1] ? "ambient" : temperature <= sustainedMax ? "base" : "brief";
  const brief = /brief/i.test(hold);
  const verdict = {
    cold: `Below ambient: the base configuration only heats. Specify the optional cooling reservoir, which cools to ${coolMin} °C.`,
    ambient: "Around ambient: the base configuration heats from ambient. For anything below ambient, specify the cooling reservoir.",
    base: `Within the base configuration: ambient to ${sustainedMax} °C, sustained.`,
    brief: brief
      ? `Within range for a short period: up to ${briefMax} °C briefly. Sustained work stays at or below ${sustainedMax} °C.`
      : `Above the ${sustainedMax} °C sustained limit: up to ${briefMax} °C is for short periods only.`,
  }[zone];
  const held = accuracy ? `Held to ±${fmt(accuracy)} °C: ${fmt(temperature - accuracy)} to ${fmt(temperature + accuracy)} °C.` : null;
  const mode = zone === "cold" ? "cold" : zone === "brief" ? "brief" : zone === "base" ? "hot" : "base";
  const heat = zone === "base" ? (temperature - AMBIENT_BAND[1]) / (sustainedMax - AMBIENT_BAND[1]) : 0;

  return (
    <PlannerShell
      aside={
        <div className={styles.thermo} data-zone={zone} data-over={zone === "brief" && !brief ? "" : undefined}>
          <div aria-hidden="true" className={styles.thermoScale}>
            <span className={styles.thermoBand} data-band="cold" style={{ bottom: 0, height: at(AMBIENT) }}>
              <span>Cooling reservoir · to {coolMin} °C</span>
            </span>
            <span className={styles.thermoBand} data-band="base" style={{ bottom: at(AMBIENT), height: `calc(${at(sustainedMax)} - ${at(AMBIENT)})` }}>
              <span>Sustained · ambient to {sustainedMax} °C</span>
            </span>
            <span className={styles.thermoBand} data-band="brief" style={{ bottom: at(sustainedMax), height: `calc(100% - ${at(sustainedMax)})` }}>
              <span>Short periods · to {briefMax} °C</span>
            </span>
            <span className={styles.thermoColumn} style={{ height: at(temperature) }} />
            <span className={styles.thermoMark} style={{ bottom: at(temperature) }}>
              {fmt(temperature)} °C{accuracy ? <small> ±{fmt(accuracy)}</small> : null}
            </span>
            {[coolMin, sustainedMax, briefMax].map((value) => (
              <span className={styles.thermoTick} key={value} style={{ bottom: at(value) }}>
                {value}
              </span>
            ))}
            <span className={styles.thermoTick} data-ambient="" style={{ bottom: at(AMBIENT) }}>
              Ambient
            </span>
          </div>
          <CarouselTopView className={styles.thermoView} heat={heat} mode={mode} positions={ranges.positions} />
        </div>
      }
      planner={planner}
    >
      <label className={styles.controlLabel} htmlFor={`${planner.sectionId}-temperature`}>
        {target?.title}
        {target?.hint ? <span>{target.hint}</span> : null}
      </label>
      <div className={styles.readout}>
        <output htmlFor={`${planner.sectionId}-temperature`}>{fmt(temperature)}</output>
        <span>°C</span>
      </div>
      <input
        className={styles.slider}
        data-zone={zone}
        id={`${planner.sectionId}-temperature`}
        max={briefMax}
        min={coolMin}
        onChange={(event) => setTemperature(Number(event.target.value))}
        step="1"
        type="range"
        value={temperature}
      />
      {durations.length ? (
        <fieldset className={styles.choices}>
          <legend className={styles.controlLabel}>
            {duration.title}
            {duration.hint ? <span>{duration.hint}</span> : null}
          </legend>
          <div>
            {durations.map((choice) => (
              <button aria-pressed={hold === choice} key={choice} onClick={() => setHold(choice)} type="button">
                {choice}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}
      <div aria-live="polite" className={styles.verdict} data-zone={zone}>
        <p className={styles.verdictMain}>{verdict}</p>
        {held ? <p>{held}</p> : null}
      </div>
      <LeadCaptureForm
        className="mt-6"
        formType="setup-configurator"
        productName={productName}
        submitLabel={SUBMIT}
        successMessage={thanks}
        summary={[
          `1. ${target?.title}\n   -> ${fmt(temperature)} °C\n   = ${verdict}${held ? ` ${held}` : ""}`,
          durations.length ? `2. ${duration.title}\n   -> ${hold}` : null,
        ]
          .filter(Boolean)
          .join("\n\n")}
        triggerLabel={planner.ctaLabel ?? SUBMIT}
      />
    </PlannerShell>
  );
}
