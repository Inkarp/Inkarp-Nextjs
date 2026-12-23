"use client";

import { useEffect, useRef, useState } from "react";
import { dexterWish } from "@/data/dexter";
import styles from "./DexterLauncher.module.css";
import { useDexterLife, useDexterStage } from "./useDexterStage";

const between = (low, high) => low + Math.random() * (high - low);
const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Canvas pixels to match the size he is shown at (half as many again, for thin
 * lines): a big canvas squeezed small looks rough.
 */
function sharpen(stage, canvasBox, settings, grow = 1) {
  const shown = (canvasBox.clientWidth * grow * (window.devicePixelRatio || 1)) / settings.width;
  stage.ratio(Math.min(shown * 1.5, 3));
}

/**
 * The chat button as the moving Dexter, whatever he hides behind (DexterCurtain,
 * DexterEdge). He peeks, ducks back and looks out again; on click he steps out,
 * waves and wishes the visitor, and then `onOpen` opens the chat. A second click
 * skips straight to the chat. `calling` keeps him looking out, for the help
 * bubble. `festive` is today's look (festiveToday). On phones he goes away while
 * the visitor fills in a form.
 *
 * The scenery gives its `settings` (see stage.js), its `moves` and, as
 * `children`, a function of { hostRef, isOut, status } that draws the button.
 * `moves`: hide, glimpse, peek, near, back, out and still (no motion), each
 * called with the stage, and `windUp`, the ms between going back and coming out.
 */
export default function DexterLauncher({
  buttonClass, buttonRef, calling, children, className, festive, isOpen, moves, onOpen, onPress, settings: scenery,
}) {
  const rootRef = useRef(null);
  const hostRef = useRef(null);
  const timersRef = useRef([]);
  const greetedRef = useRef(false);
  const [greeting, setGreeting] = useState(false);
  const [wish, setWish] = useState(null);
  const [isOut, setIsOut] = useState(false);
  const [settings] = useState(() => ({ ...scenery, hat: festive.hat }));
  const { stageRef, status } = useDexterStage(hostRef, settings);
  const stepping = greeting && !isOpen;

  useDexterLife(stageRef, hostRef, settings, status === "ready" && !isOpen);

  useEffect(() => {
    if (status === "ready") moves.hide(stageRef.current, { snap: true });
  }, [moves, stageRef, status]);

  // At rest: peek, hide, peek again; lean out when someone comes near.
  useEffect(() => {
    const stage = stageRef.current;
    const button = buttonRef.current;
    if (status !== "ready" || isOpen || greeting || !stage || !button) return undefined;
    stage.front(false);
    stage.brow(0);
    sharpen(stage, hostRef.current, settings);

    if (prefersCalm()) {
      moves.still(stage);
      return undefined;
    }

    let timer;
    const after = (delay, next) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(next, delay);
    };
    const hide = () => {
      moves.hide(stage);
      after(between(900, 1900), look);
    };
    const peek = () => {
      moves.peek(stage);
      after(between(7000, 13000), hide);
    };
    function look() {
      moves.glimpse(stage);
      after(between(900, 1500), peek);
    }
    const near = () => {
      window.clearTimeout(timer);
      moves.near(stage);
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
    moves.hide(stage);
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
  }, [buttonRef, calling, greeting, isOpen, moves, settings, stageRef, status]);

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

  // Once the chat covers the corner, go back to hiding for next time.
  useEffect(() => {
    if (!isOpen) return undefined;
    clearTimers();
    const reset = () => {
      setGreeting(false);
      setIsOut(false);
      setWish(null);
    };
    const timer = window.setTimeout(() => {
      reset();
      if (stageRef.current) moves.hide(stageRef.current, { snap: true });
    }, 400);
    return () => {
      window.clearTimeout(timer);
      reset();
    };
  }, [isOpen, moves, stageRef]);

  function press() {
    if (greeting) {
      clearTimers();
      onOpen();
      return;
    }
    onPress();
    const stage = stageRef.current;
    if (!stage || prefersCalm()) {
      onOpen();
      return;
    }

    const again = greetedRef.current; // later visits to the chat get a shorter hello
    greetedRef.current = true;
    const at = (delay, action) => timersRef.current.push(window.setTimeout(action, delay));
    clearTimers();
    setGreeting(true);
    sharpen(stage, hostRef.current, settings, Number.parseFloat(getComputedStyle(rootRef.current).getPropertyValue("--grow")) || 1);
    stage.brow(1);
    moves.back(stage);
    at(moves.windUp, () => {
      stage.front(true);
      setIsOut(true);
      stage.look(-0.25, -0.1);
      moves.out(stage);
      stage.wave(again ? 1.4 : 2.4);
    });
    at(moves.windUp + 280, () => {
      setWish(dexterWish(new Date().getHours(), festive.name));
      stage.talk(again ? 1 : 1.9);
    });
    at(again ? 2000 : 3100, onOpen);
  }

  return (
    <div
      className={`${styles.launcher} ${className}`}
      data-away={isOpen ? "" : undefined}
      data-dexter-stage
      data-floating-widget
      data-front={isOut ? "" : undefined}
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
        className={`${styles.button} ${buttonClass}`}
        data-lead-action
        onClick={press}
        ref={buttonRef}
        tabIndex={isOpen ? -1 : undefined}
        type="button"
      >
        {children({ hostRef, isOut: isOut && stepping, status })}
      </button>
    </div>
  );
}
