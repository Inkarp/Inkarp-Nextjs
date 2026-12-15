"use client";

import CountUp from "./CountUp";
import styles from "./WatchItRun.module.css";

/**
 * Preview A, "Watch it run": the page's key figures (the stats bar on the live
 * page) as the instrument's own readouts in the hero, powering on one after
 * another. The preview's workflow stage is now live on every product page:
 * src/components/products/sections/WorkflowStage.jsx.
 */

export function HeroReadouts({ stats }) {
  if (!stats?.length) return null;
  return (
    <dl className={styles.readouts}>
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
