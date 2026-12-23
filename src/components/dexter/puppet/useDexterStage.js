"use client";

import { useEffect, useRef, useState } from "react";

const between = (low, high) => low + Math.random() * (high - low);

// What the page can ask of the stage (see the api in stage.js).
const CALLS = ["pose", "front", "look", "brow", "blink", "wave", "talk", "think", "ratio"];

/**
 * Puts the moving Dexter inside `hostRef`'s element, drawn by his own worker:
 * once the page is idle (and the homepage opening is over), or straight away
 * with `settings.eager`. `settings` must be a constant (see stage.js). With
 * `settings.follow` the stage calls its `onHead` as his head moves. Status:
 * "loading", "ready", or "still" when this browser can't draw him, in which
 * case the plain picture is shown.
 */
export function useDexterStage(hostRef, settings) {
  const stageRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "display:block;width:100%;height:100%;max-width:none";
    let worker;

    const stop = () => {
      worker?.terminate();
      canvas.remove();
      stageRef.current = null;
    };
    const giveUp = () => {
      stop();
      setStatus("still");
    };
    let id;
    const begin = () => {
      // The homepage opening hides the floating widgets; don't take the graphics
      // chip away from it while it plays.
      if (!settings.eager && document.body.matches('[data-curtain-down], [data-lab-intro="playing"]')) {
        id = window.setTimeout(begin, 400);
        return;
      }
      try {
        hostRef.current.append(canvas);
        const offscreen = canvas.transferControlToOffscreen();
        worker = new Worker(new URL("./stage.worker.js", import.meta.url), { type: "module" });
        const stage = Object.fromEntries(CALLS.map((call) => [call, (...args) => worker.postMessage({ call, args })]));
        worker.onerror = giveUp;
        worker.onmessage = ({ data }) => {
          if (data.head) stage.onHead?.(...data.head);
          else if (data.failed) giveUp();
          else {
            stageRef.current = stage;
            setStatus("ready");
          }
        };
        const src = new URL(settings.src, window.location.href).href;
        worker.postMessage({ canvas: offscreen, settings: { ...settings, src, density: window.devicePixelRatio || 1 } }, [offscreen]);
      } catch {
        giveUp();
      }
    };

    const idle = !settings.eager && "requestIdleCallback" in window;
    const idleId = idle ? window.requestIdleCallback(begin, { timeout: 3000 }) : 0;
    if (!idle) id = window.setTimeout(begin, settings.eager ? 0 : 500);
    return () => {
      if (idle) window.cancelIdleCallback(idleId);
      window.clearTimeout(id);
      stop();
    };
  }, [hostRef, settings]);

  return { stageRef, status };
}

/** Blinks, follows the pointer, and glances around when nothing moves. */
export function useDexterLife(stageRef, hostRef, settings, awake) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!awake || !stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let blinkTimer;
    let glanceTimer;
    let frame = 0;
    let seen = { x: -0.4, y: -0.2 };

    const blink = () => {
      stage.blink();
      blinkTimer = window.setTimeout(blink, Math.random() < 0.18 ? 280 : between(2200, 5200));
    };
    const glance = () => {
      stage.look(between(-1, 0.7), between(-0.7, 0.5));
      glanceTimer = window.setTimeout(() => {
        stage.look(seen.x, seen.y);
        glanceTimer = window.setTimeout(glance, between(2600, 5200));
      }, between(700, 1400));
    };
    const onMove = (event) => {
      const { clientX, clientY } = event;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const box = hostRef.current?.getBoundingClientRect();
        if (!box?.width) return;
        seen = {
          x: Math.min(1, Math.max(-1, (clientX - box.left - box.width * settings.face[0]) / 260)),
          y: Math.min(1, Math.max(-1, (clientY - box.top - box.height * settings.face[1]) / 240)),
        };
        stage.look(seen.x, seen.y);
        window.clearTimeout(glanceTimer);
        glanceTimer = window.setTimeout(glance, 3600);
      });
    };

    blinkTimer = window.setTimeout(blink, 1800);
    glanceTimer = window.setTimeout(glance, 2600);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(glanceTimer);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [awake, hostRef, settings, stageRef]);
}
