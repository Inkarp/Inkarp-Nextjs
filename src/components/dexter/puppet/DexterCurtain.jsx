"use client";

import { useEffect, useRef, useState } from "react";
import { DEXTER_PUPPET, dexterWish } from "@/data/dexter";
import styles from "./DexterCurtain.module.css";
import { Flurry, Lights, SnowCap } from "./Festive";
import StillDexter from "./StillDexter";
import { useDexterLife, useDexterStage } from "./useDexterStage";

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

/**
 * Canvas pixels to match the size he is shown at (half as many again, for the
 * thin curtain trim): a big canvas squeezed small looks rough.
 */
function sharpen(stage, canvasBox, grow = 1) {
  const shown = (canvasBox.clientWidth * grow * (window.devicePixelRatio || 1)) / SETTINGS.width;
  stage.ratio(Math.min(shown * 1.5, 3));
}

const between = (low, high) => low + Math.random() * (high - low);

/**
 * The chat button as a small stage. Dexter peeks through the curtains, ducks
 * back and looks out again; on click the curtains open, he steps out, waves and
 * wishes the visitor, and then `onOpen` opens the chat. A second click skips
 * straight to the chat. `calling` keeps him looking out, for the help bubble.
 * `festive` is today's look (festiveToday): lights on the stage, a hat on him.
 *
 * It is tiny at rest and grows only for the greeting. On phones it goes away
 * while the visitor fills in a form.
 */
export default function DexterCurtain({ buttonRef, calling, festive, isOpen, onPress, onOpen }) {
  const hostRef = useRef(null);
  const timersRef = useRef([]);
  const greetedRef = useRef(false);
  const [greeting, setGreeting] = useState(false);
  const [wish, setWish] = useState(null);
  const [inFront, setInFront] = useState(false);
  const rootRef = useRef(null);
  const [settings] = useState(() => ({ ...SETTINGS, hat: festive.hat }));
  const { stageRef, status } = useDexterStage(hostRef, settings);
  const stepping = greeting && !isOpen;

  useDexterLife(stageRef, hostRef, settings, status === "ready" && !isOpen);

  // Behind the curtains: peek, hide, peek again; lean out when someone comes near.
  useEffect(() => {
    const stage = stageRef.current;
    const button = buttonRef.current;
    if (status !== "ready" || isOpen || greeting || !stage || !button) return undefined;
    stage.front(false);
    stage.brow(0);
    sharpen(stage, hostRef.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.pose("peek", { snap: true });
      return undefined;
    }

    let timer;
    const after = (delay, next) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(next, delay);
    };
    const hide = () => {
      stage.pose("hidden");
      after(between(900, 1900), look);
    };
    const peek = () => {
      const side = Math.random() < 0.5 ? -1 : 1;
      stage.pose("peek", { rot: side * between(0.05, 0.1), x: 0.5 - side * 0.01 });
      after(between(7000, 13000), hide);
    };
    function look() {
      stage.pose("eyes");
      after(between(900, 1500), peek);
    }
    const near = () => {
      window.clearTimeout(timer);
      stage.pose("lean");
      stage.brow(1);
    };
    const onFocus = () => {
      if (button.matches(":focus-visible")) near(); // keyboard, not a mouse click
    };
    const away = () => {
      stage.brow(0);
      peek();
    };

    if (calling) {
      near();
      return undefined;
    }
    stage.pose("hidden");
    after(700, look);
    button.addEventListener("pointerenter", near);
    button.addEventListener("pointerleave", away);
    button.addEventListener("focus", onFocus);
    button.addEventListener("blur", away);
    return () => {
      window.clearTimeout(timer);
      button.removeEventListener("pointerenter", near);
      button.removeEventListener("pointerleave", away);
      button.removeEventListener("focus", onFocus);
      button.removeEventListener("blur", away);
    };
  }, [buttonRef, calling, greeting, isOpen, stageRef, status]);

  // Phones: out of the way while the visitor fills in a form on the page.
  useEffect(() => {
    const root = rootRef.current;
    const onFocus = ({ type, target }) => {
      const field = type === "focusin" && target.closest?.("input:not([type=checkbox], [type=radio], [type=button], [type=submit]), textarea, select");
      root.toggleAttribute("data-typing", Boolean(field) && !field.closest("[role=dialog]"));
    };
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onFocus);
    return () => {
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onFocus);
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  };
  useEffect(() => clearTimers, []);

  // Once the chat covers the corner, go back behind the curtains for next time.
  useEffect(() => {
    if (!isOpen) return undefined;
    clearTimers();
    const reset = () => {
      setGreeting(false);
      setInFront(false);
      setWish(null);
    };
    const timer = window.setTimeout(reset, 400);
    return () => {
      window.clearTimeout(timer);
      reset();
    };
  }, [isOpen]);

  function press() {
    if (greeting) {
      clearTimers();
      onOpen();
      return;
    }
    onPress();
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpen();
      return;
    }

    const again = greetedRef.current; // later visits to the chat get a shorter hello
    greetedRef.current = true;
    const at = (delay, action) => timersRef.current.push(window.setTimeout(action, delay));
    clearTimers();
    setGreeting(true);
    sharpen(stage, hostRef.current, Number.parseFloat(getComputedStyle(rootRef.current).getPropertyValue("--grow")));
    stage.brow(1);
    stage.pose("duck");
    at(280, () => {
      stage.front(true);
      setInFront(true);
      stage.look(-0.25, -0.1);
      stage.pose("out");
      stage.wave(again ? 1.4 : 2.4);
    });
    at(560, () => {
      setWish(dexterWish(new Date().getHours(), festive.name));
      stage.talk(again ? 1 : 1.9);
    });
    at(again ? 2000 : 3100, onOpen);
  }

  return (
    <div
      className={styles.launcher}
      data-away={isOpen ? "" : undefined}
      data-dexter-stage
      data-floating-widget
      data-front={inFront ? "" : undefined}
      data-greeting={stepping ? "" : undefined}
      data-hat={festive.hat ? "" : undefined}
      data-status={status}
      ref={rootRef}
    >
      <div className={styles.bubbleArea} role="status">
        {wish && stepping ? (
          <p className={styles.bubble}>
            <strong>{wish.title}</strong> {wish.text}
          </p>
        ) : null}
      </div>
      <button
        aria-expanded={isOpen}
        aria-label={stepping ? "Ask Dexter: skip the greeting and open the chat" : "Ask Dexter: open the website chat"}
        className={styles.stage}
        data-lead-action
        onClick={press}
        ref={buttonRef}
        tabIndex={isOpen ? -1 : undefined}
        type="button"
      >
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
          {festive.snow && stepping && inFront ? <Flurry className={styles.flurry} /> : null}
        </span>
        <span className={styles.plate}>
          <span className={styles.dot} />
          Ask Dexter
        </span>
      </button>
    </div>
  );
}
