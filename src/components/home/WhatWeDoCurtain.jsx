import Image from "next/image";
import { FaDna, FaFlask } from "react-icons/fa6";
import { FiActivity, FiCpu, FiDroplet, FiSearch, FiX } from "react-icons/fi";
import styles from "./WhatWeDoCurtain.module.css";

// The homepage hero's own words: its headline, the six workflow stages and the
// support ring of the workflow wheel, and the "four decades" paragraph.
const STAGES = [
  { Icon: FaFlask, label: "Prepare" },
  { Icon: FaDna, label: "Discover" },
  { Icon: FiDroplet, label: "Separate" },
  { Icon: FiCpu, label: "Control" },
  { Icon: FiActivity, label: "Measure" },
  { Icon: FiSearch, label: "Analyse" },
];
const SUPPORT = ["Installation", "Training", "AMC", "Application support"];

/**
 * The "what we do" screen on the theatre curtain (HomeCurtainPull), shown when
 * no festival has its own opening animation. CSS-timed: `paused` holds it at
 * its first frame until the curtain is down; `onEnd` fires when the countdown
 * line has run out (10s), `onClose` when it's closed early. (Scrolling or
 * clicking elsewhere on the page closes it too: HomeCurtainPull listens.)
 */
export default function WhatWeDoCurtain({ paused = false, onClose, onEnd }) {
  const handleAnimationEnd = (event) => {
    if (event.animationName.includes("countdown")) onEnd?.();
  };

  return (
    <div
      aria-labelledby="what-we-do-title"
      className={`${styles.root} ${paused ? styles.paused : ""}`}
      onAnimationEnd={handleAnimationEnd}
      role="dialog"
    >
      <div aria-hidden="true" className={styles.grid} />

      <div className={styles.inner}>
        <p className={styles.eyebrow}>What we do</p>
        <h2 className={styles.title} id="what-we-do-title">
          Your lab has a workflow. <em>We help build the right solution</em> around it.
        </h2>

        <div className={styles.flow}>
          <span aria-hidden="true" className={styles.track}>
            <span className={styles.sample} />
          </span>
          <ol className={styles.stages}>
            {STAGES.map(({ Icon, label }, index) => (
              <li key={label} style={{ "--i": index }}>
                <span aria-hidden="true" className={styles.stageIcon}>
                  <Icon />
                </span>
                {label}
              </li>
            ))}
          </ol>
        </div>

        <ul aria-label="Support around it" className={styles.support}>
          {SUPPORT.map((item, index) => (
            <li key={item} style={{ "--i": index }}>
              {item}
            </li>
          ))}
        </ul>

        <p className={styles.copy}>
          Since 1985, Inkarp has helped Indian laboratories move from scientific need to supported use — bringing
          together global principals, product lines, application guidance, installation support, and service across
          India.
        </p>

        <Image alt="Inkarp: Your Knowledge... Our Solution...!" className={styles.logo} height={50} src="/InkarpLogo.svg" width={104} />
      </div>

      <button className={styles.close} data-curtain-close="" onClick={onClose} type="button">
        Close <FiX aria-hidden="true" />
      </button>
      <span aria-hidden="true" className={styles.countdown}>
        <span />
      </span>
    </div>
  );
}
