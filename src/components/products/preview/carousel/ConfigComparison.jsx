"use client";

import { useRef } from "react";
import { clamp01, passProgress, useRevealRoot, useScrollFrame } from "@/components/our-story-preview/motion";
import LeadText from "@/components/products/sections/LeadText";
import SectionDisclaimer from "@/components/products/sections/SectionDisclaimer";
import SectionHeader from "@/components/products/sections/SectionHeader";
import CarouselTopView from "./CarouselTopView";
import styles from "./TurnTheCarousel.module.css";

/**
 * The Method Comparison with the two configurations on one temperature line,
 * drawn as the section scrolls up the screen: the heating range first (the
 * same in both), then the reservoir's cooling reaching down below ambient.
 * The page's comparison table and note follow word for word, a row at a time.
 */
const DISCLAIMER =
  "This is a generalised comparison with a typical basic manual setup for illustration - not a comparison with any specific competitor product. Capabilities depend on the exact equipment compared.";
const AMBIENT = 20;

export default function ConfigComparison({ data, ranges }) {
  const rootRef = useRef(null);
  const { coolMin, sustainedMax, briefMax } = ranges;
  useRevealRoot(rootRef);
  useScrollFrame(
    rootRef,
    (progress) => rootRef.current?.style.setProperty("--draw", clamp01((progress - 0.12) / 0.4).toFixed(3)),
    passProgress,
  );

  const columns = data?.columns ?? [];
  const rows = data?.rows ?? [];
  const drawable = columns.length === 2 && coolMin != null && sustainedMax != null && briefMax != null;
  const span = drawable ? briefMax - coolMin : 1;
  const at = (value) => ((value - coolMin) / span) * 100;

  return (
    <section className={styles.compare} id={data?.sectionId ?? "comparison"} ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <SectionHeader description={data?.description} eyebrow={data?.eyebrow} title={data?.title} />
        {data?.paragraphs?.map((paragraph, index) => (
          <p className="mb-4 text-sm leading-7 text-ink-soft" key={index}>
            {paragraph}
          </p>
        ))}

        {drawable ? (
          <div
            aria-hidden="true"
            className={styles.lines}
            style={{ "--ambient": `${at(AMBIENT)}%`, "--sustained": `${at(sustainedMax)}%` }}
          >
            {columns.map((column, index) => (
              <div className={styles.line} data-cold={index === 1 ? "" : undefined} key={column.label}>
                <div className={styles.lineHead}>
                  <CarouselTopView className={styles.lineView} mode={index === 1 ? "cold" : "hot"} heat={0.6} positions={ranges.positions} />
                  <span>{column.label}</span>
                </div>
                <div className={styles.lineTrack}>
                  {index === 1 ? <span className={styles.segCold} /> : null}
                  <span className={styles.segHeat} />
                  <span className={styles.segBrief} />
                </div>
              </div>
            ))}
            <div className={styles.axis}>
              {[coolMin, 0, sustainedMax, briefMax].map((value) => (
                <span key={value} style={{ left: `${at(value)}%` }}>
                  {value} °C
                </span>
              ))}
              <span data-ambient="" style={{ left: `${at(AMBIENT)}%` }}>
                Ambient
              </span>
            </div>
          </div>
        ) : null}

        <div className={styles.compareTableBox}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th scope="col">{data?.featureLabel ?? "Parameter"}</th>
                {columns.map((column) => (
                  <th key={column.label} scope="col">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr data-reveal="" key={row.feature} style={{ "--i": index }}>
                  <th scope="row">{row.feature}</th>
                  {row.values.map((value, column) => (
                    <td key={column}>
                      <LeadText text={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data?.notes?.map((note, index) => (
          <p className={styles.compareNote} data-reveal="" key={index}>
            {note}
          </p>
        ))}
        <SectionDisclaimer>{data?.disclaimer ?? DISCLAIMER}</SectionDisclaimer>
      </div>
    </section>
  );
}
