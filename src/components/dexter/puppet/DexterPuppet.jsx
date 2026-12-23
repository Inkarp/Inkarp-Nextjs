"use client";

import { useEffect, useRef, useState } from "react";
import { DEXTER_ART, DEXTER_PUPPET } from "@/data/dexter";
import styles from "./DexterPuppet.module.css";
import StillDexter from "./StillDexter";
import { useDexterLife, useDexterStage } from "./useDexterStage";

const SETTINGS = {
  src: DEXTER_PUPPET,
  width: 180,
  height: 124,
  frame: { x: 30, y: 24, w: 120, h: 100, radius: 0 }, // the 24 above him is for a festival hat
  curtain: false,
  pose: "below",
  face: [0.5, 0.58],
};

/**
 * Dexter standing behind the top edge of the chat window. He pops up with a
 * wave when it opens, thinks while an answer is on its way, talks while it is
 * being written, and looks down at the box while the visitor types. When he
 * isn't `awake` he ducks behind the window.
 */
export default function DexterPuppet({ awake, hat, status: doing = "idle" }) {
  const hostRef = useRef(null);
  const [settings] = useState(() => ({ ...SETTINGS, hat }));
  const { stageRef, status } = useDexterStage(hostRef, settings);

  useDexterLife(stageRef, hostRef, settings, status === "ready" && awake);

  useEffect(() => {
    const stage = stageRef.current;
    if (status !== "ready" || !stage) return undefined;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!awake || calm) {
      stage.pose(awake ? "greet" : "below", { snap: calm });
      return undefined;
    }
    const up = window.setTimeout(() => {
      stage.pose("greet");
      stage.wave(1.5);
    }, 180);
    const rest = window.setTimeout(() => stage.pose("stand"), 1900);
    return () => {
      window.clearTimeout(up);
      window.clearTimeout(rest);
    };
  }, [awake, stageRef, status]);

  useEffect(() => {
    const stage = stageRef.current;
    if (status !== "ready" || !stage || !awake) return undefined;
    stage.think(doing === "thinking");
    if (doing !== "talking") return undefined;
    stage.talk(1.6); // long enough to see, even when the answer arrives in one go
    const more = window.setInterval(() => stage.talk(1), 500);
    return () => window.clearInterval(more);
  }, [awake, doing, stageRef, status]);

  useEffect(() => {
    const panel = hostRef.current?.closest('[role="dialog"]');
    if (status !== "ready" || !awake || !panel) return undefined;
    const onInput = () => stageRef.current?.look(0, 1);
    panel.addEventListener("input", onInput);
    return () => panel.removeEventListener("input", onInput);
  }, [awake, stageRef, status]);

  return (
    <div aria-label={DEXTER_ART.alt} className={styles.place} data-status={status} role="img">
      {status === "still" && awake ? <StillDexter className={styles.still} hat={hat} /> : null}
      <div className={styles.canvas} ref={hostRef} />
    </div>
  );
}
