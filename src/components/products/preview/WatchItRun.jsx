"use client";

import CountUp from "./CountUp";
import styles from "./WatchItRun.module.css";

/**
 * The key figures as the instrument's own readouts in the hero (the reviewed
 * layout, Hei-VAP Core), powering on one after another, in place of the stats
 * bar under the hero.
 */

// tone "light" (the reviewed layout): light grey cards with dark figures
// and a short red line on top, in place of the dark display panels.
export function HeroReadouts({ stats, tone }) {
  if (!stats?.length) return null;
  return (
    <dl className={`${styles.readouts} ${tone === "light" ? styles.light : ""}`}>
      {stats.map((stat, index) => (
        <div className={styles.readout} key={stat.label} style={{ "--i": index }}>
          <dt className={styles.readoutLabel}>{stat.label}</dt>
          <dd className={styles.readoutValue}>
            <CountUp delay={250 + index * 180} value={stat.value} />
          </dd>
          <span aria-hidden="true" className={styles.readoutLed} />
        </div>
      ))}
    </dl>
  );
}
