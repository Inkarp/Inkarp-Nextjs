"use client";

import { useEffect, useRef, useState } from "react";
import { passProgress, useRevealRoot, useScrollFrame } from "@/components/our-story-preview/motion";
import CountUp from "../CountUp";
import CarouselTopView from "./CarouselTopView";
import styles from "./TurnTheCarousel.module.css";

/**
 * The stats bar as a dial: the page's own key figures round the carousel
 * seen from above. The carousel turns as the page scrolls past it; on screen
 * it steps through the figures one at a time, lighting the part each one is
 * about (pointing at a figure holds it). The tubes fill one after another the
 * first time it comes into view.
 */
const PARTS = [
  [/position/i, "tubes"],
  [/stir|rpm/i, "stir"],
  [/cool|reservoir/i, "cool"],
  [/heat|accuracy|temperature/i, "heat"],
  [/volume/i, "liquid"],
  [/energy|insulat/i, "insulation"],
  [/inert|gas|atmosphere/i, "gas"],
];
const partFor = (stat) => PARTS.find(([test]) => test.test(`${stat?.label} ${stat?.value}`))?.[1] ?? null;

const STEP_MS = 2600;

export default function CarouselDial({ stats = [], intro, positions }) {
  const rootRef = useRef(null);
  const viewRef = useRef(null);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(null);
  useRevealRoot(rootRef);

  // The carousel turns as the section passes: a third of a turn in all.
  const reduced = useScrollFrame(
    rootRef,
    (progress) => viewRef.current?.style.setProperty("--turn", `${((progress - 0.5) * 120).toFixed(2)}deg`),
    passProgress,
  );

  // On screen, step through the figures.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced || stats.length < 2) return undefined;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearInterval(timer);
        if (entry.isIntersecting) timer = window.setInterval(() => setActive((index) => (index + 1) % stats.length), STEP_MS);
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduced, stats.length]);

  if (!stats.length) return null;
  const current = held ?? active;
  const half = Math.ceil(stats.length / 2);

  return (
    <section aria-label="Key figures" className={styles.dialSection} ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {intro ? <p className={styles.dialIntro}>{intro}</p> : null}
        <div className={styles.dial} style={{ "--half": half }}>
          <div className={styles.dialView} ref={viewRef}>
            <CarouselTopView part={partFor(stats[current])} positions={positions} reveal />
          </div>
          <ul className={styles.dialStats}>
            {stats.map((stat, index) => (
              <li
                className={styles.dialStat}
                data-on={index === current ? "" : undefined}
                data-reveal=""
                data-side={index < half ? "left" : "right"}
                key={stat.label}
                onMouseEnter={() => setHeld(index)}
                onMouseLeave={() => setHeld(null)}
                style={{ "--i": index, "--row": (index % half) + 1 }}
              >
                <span className={styles.dialValue}>
                  <CountUp delay={200 + index * 90} value={stat.value} />
                </span>
                <span className={styles.dialLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
