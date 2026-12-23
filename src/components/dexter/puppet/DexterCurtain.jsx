"use client";

import { DEXTER_PUPPET } from "@/data/dexter";
import styles from "./DexterCurtain.module.css";
import DexterLauncher from "./DexterLauncher";
import { Flurry, Lights, SnowCap } from "./Festive";
import StillDexter from "./StillDexter";

// In design units (--u in the CSS), scaled per screen. The canvas is bigger
// than the frame so Dexter can rise out of it and wave (keep in step with .canvas).
const SETTINGS = {
  src: DEXTER_PUPPET,
  width: 204,
  height: 170,
  frame: { x: 50, y: 70, w: 136, h: 100, radius: 14 },
  pose: "hidden",
  face: [0.58, 0.77],
};

const MOVES = {
  windUp: 280,
  hide: (stage, options) => stage.pose("hidden", options),
  glimpse: (stage) => stage.pose("eyes"),
  peek: (stage) => {
    const side = Math.random() < 0.5 ? -1 : 1;
    stage.pose("peek", { rot: side * (0.05 + Math.random() * 0.05), x: 0.5 - side * 0.01 });
  },
  near: (stage) => stage.pose("lean"),
  still: (stage) => stage.pose("peek", { snap: true }),
  back: (stage) => stage.pose("duck"),
  out: (stage) => stage.pose("out"),
};

/**
 * The chat button as a small stage: Dexter peeks through its curtains, and on
 * click they open and he steps out (DexterLauncher). In a festival there are
 * lights on the stage. It is tiny at rest and grows only for the greeting.
 */
export default function DexterCurtain({ festive, ...props }) {
  return (
    <DexterLauncher {...props} buttonClass={styles.stage} className={styles.launcher} festive={festive} moves={MOVES} settings={SETTINGS}>
      {({ hostRef, isOut, status }) => (
        <>
          <span className={styles.frame}>
            {status === "still" ? (
              <span className={styles.still}><StillDexter className={styles.figure} hat={festive.hat} /></span>
            ) : null}
            <span className={styles.cloth} />
            {festive.lights ? (
              <span className={styles.festive}>
                {festive.snow ? <SnowCap className={styles.snow} /> : null}
                <Lights className={styles.lights} colors={festive.lights} id="dexter-stage-lights" viewBox="0 0 68 14" />
              </span>
            ) : null}
            <span className={styles.canvas} ref={hostRef} />
            {festive.snow && isOut ? <Flurry className={styles.flurry} /> : null}
          </span>
          <span className={styles.plate}>
            <span className={styles.dot} />
            Ask Dexter
          </span>
        </>
      )}
    </DexterLauncher>
  );
}
