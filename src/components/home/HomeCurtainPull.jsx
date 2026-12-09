"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import curtain from "./Curtain.module.css";
import CurtainTab from "./CurtainTab";
import { measureStage, setStageTop } from "./curtainStage";
import LabIntro from "./LabIntro";
import WhatWeDoCurtain from "./WhatWeDoCurtain";
import styles from "./HomeCurtainPull.module.css";

// A drag counts once the tab has moved this far (shorter is a tap).
const DRAG_START_PX = 6;
// Let go past this share of the way down and the curtain drops the rest.
const OPEN_AT = 0.22;
// The curtain fades in over its first few pixels, so it doesn't pop over the strip.
const FADE_IN_PX = 24;
// Scrolling the page further than this raises the curtain.
const SCROLL_CLOSE_PX = 4;

// While the curtain is down the floating widgets (chat, scroll-to-top) and the
// webinar strip (which holds its countdown meanwhile) step aside, as during
// the opening animation. Its own body flag: the opening animation clears
// `data-lab-intro` when it ends, which may be mid-pull.
const FLOATS_HIDDEN_CSS = `body[data-curtain-down] :is([data-floating-widget],[data-webinar-notice]){visibility:hidden!important}`;

const easeOut = (t) => 1 - (1 - t) ** 3;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * The candy-cane tab hanging under the homepage campaign strip. Pull it down
 * (or tap it) and the theatre curtain comes down from the strip to the bottom
 * of the screen, under the header: during a festival with its own opening
 * animation (`theme`, e.g. "christmas") that animation plays again; otherwise a
 * "what we do" screen shows. When it is over, closed, or the visitor uses the
 * page (clicks elsewhere, scrolls), it rolls back up into the strip. Render it
 * inside HomeCurtainStage, after the strip.
 */
export default function HomeCurtainPull({ theme }) {
  // 0 = closed; otherwise a fresh key per pull, so the show starts from the top.
  const [openKey, setOpenKey] = useState(0);
  const [playing, setPlaying] = useState(false);
  const anchorRef = useRef(null);
  const handleRef = useRef(null);
  const frameRef = useRef(null);
  // Where the stage is (top on screen, height = the strip's) for this pull.
  const boxRef = useRef({ top: 0, height: 0 });
  const progressRef = useRef(0);
  const fadeRef = useRef(0);
  const frameIdRef = useRef(0);
  const dragRef = useRef(null);
  const ignoreClickUntilRef = useRef(0);
  const openRef = useRef(false);
  const closingRef = useRef(false);

  const label =
    theme === "christmas"
      ? "Pull down to replay the Christmas greeting"
      : theme
        ? "Pull down to replay the festive greeting"
        : "Pull down to see what we do";

  // How far the tab travels from the strip's bottom edge to the screen's.
  const travel = useCallback(() => {
    const { top, height } = boxRef.current;
    return Math.max(1, window.innerHeight - top - height);
  }, []);

  const paint = useCallback((progress, fade) => {
    progressRef.current = progress;
    fadeRef.current = fade;
    const frame = frameRef.current;
    if (!frame) return;
    frame.style.setProperty("--curtain", progress.toFixed(4));
    frame.style.opacity = fade.toFixed(3);
  }, []);

  const fadeFor = useCallback(
    (progress) => Math.min(1, (progress * travel()) / FADE_IN_PX),
    [travel],
  );

  /** Runs `step(t)` for t from 0 to 1 over `ms`, then `done`. Replaces any running tween. */
  const tween = useCallback((ms, step, done) => {
    window.cancelAnimationFrame(frameIdRef.current);
    const start = performance.now();
    const tick = (now) => {
      // A frame's timestamp can be a little before `start`.
      const t = Math.min(1, Math.max(0, (now - start) / ms));
      step(t);
      if (t < 1) frameIdRef.current = window.requestAnimationFrame(tick);
      else done?.();
    };
    frameIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  const begin = useCallback(() => {
    boxRef.current = measureStage(anchorRef.current) ?? { top: 0, height: 0 };
    progressRef.current = 0;
    fadeRef.current = 0;
    closingRef.current = false;
    openRef.current = true;
    document.body.dataset.curtainDown = "";
    setPlaying(false);
    setOpenKey(Date.now());
  }, []);

  const finish = useCallback(() => {
    const hadFocus = frameRef.current?.contains(document.activeElement);
    openRef.current = false;
    closingRef.current = false;
    delete document.body.dataset.curtainDown;
    setPlaying(false);
    setOpenKey(0);
    if (hadFocus) handleRef.current?.focus({ preventScroll: true });
  }, []);

  const open = useCallback(() => {
    if (!openRef.current) begin();
    const from = progressRef.current;
    tween(
      Math.max(280, 850 * (1 - from)),
      (t) => {
        const progress = from + (1 - from) * easeOut(t);
        paint(progress, Math.max(fadeRef.current, fadeFor(progress)));
      },
      () => setPlaying(true),
    );
  }, [begin, fadeFor, paint, tween]);

  const close = useCallback(() => {
    if (!openRef.current || closingRef.current) return;
    closingRef.current = true;
    // The page may have scrolled while it was down; the curtain keeps
    // reaching the bottom of the screen as it rises.
    boxRef.current = setStageTop(frameRef.current) ?? boxRef.current;
    const from = progressRef.current;
    const startFade = fadeRef.current;
    tween(
      Math.max(200, 950 * from),
      (t) => paint(from * (1 - easeInOut(t)), startFade),
      // Rolled up over the strip: fade away and leave the strip itself.
      () => tween(260, (t) => paint(0, startFade * (1 - t)), finish),
    );
  }, [finish, paint, tween]);

  // A new curtain: hang it from the strip's edge and paint where the pull is.
  useLayoutEffect(() => {
    if (!openKey || !frameRef.current) return;
    frameRef.current.style.setProperty("--curtain-st", `${boxRef.current.top}px`);
    paint(progressRef.current, fadeRef.current);
  }, [openKey, paint]);

  // While it is down, using the page raises it: Escape, a click or tap
  // anywhere outside it, the mouse wheel, or scrolling.
  useEffect(() => {
    if (!openKey) return undefined;
    const scrollFrom = window.scrollY;
    const onKeyDown = (event) => {
      if (event.key === "Escape") close();
    };
    const onPointerDown = (event) => {
      if (!frameRef.current?.contains(event.target)) close();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - scrollFrom) > SCROLL_CLOSE_PX) close();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("wheel", close, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("wheel", close);
      window.removeEventListener("scroll", onScroll);
    };
  }, [close, openKey]);

  // Keyboard focus moves to the curtain's Close button.
  useEffect(() => {
    if (playing) frameRef.current?.querySelector("[data-curtain-close]")?.focus({ preventScroll: true });
  }, [playing]);

  useEffect(
    () => () => {
      window.cancelAnimationFrame(frameIdRef.current);
      if (openRef.current) delete document.body.dataset.curtainDown;
    },
    [],
  );

  const onPointerDown = (event) => {
    if (event.button !== 0 || openRef.current) return;
    dragRef.current = { id: event.pointerId, startY: event.clientY, dragging: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const pulled = event.clientY - drag.startY;
    if (!drag.dragging) {
      if (pulled < DRAG_START_PX) return;
      drag.dragging = true;
      begin();
    }
    const progress = Math.min(1, Math.max(0, pulled / travel()));
    paint(progress, fadeFor(progress));
  };

  const onPointerUp = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    dragRef.current = null;
    // A tap: the click that follows opens it.
    if (!drag.dragging) return;
    ignoreClickUntilRef.current = performance.now() + 400;
    if (event.type === "pointerup" && progressRef.current >= OPEN_AT) open();
    else close();
  };

  const onClick = () => {
    if (performance.now() < ignoreClickUntilRef.current || openRef.current) return;
    open();
  };

  return (
    <>
      <div className={styles.anchor} data-curtain-anchor="" ref={anchorRef}>
        {/* React hoists this into <head> once; it only bites while the flag is on. */}
        <style href="curtain-floats" precedence="default">
          {FLOATS_HIDDEN_CSS}
        </style>
        <button
          aria-label={label}
          className={styles.handle}
          data-open={openKey ? "" : undefined}
          onClick={onClick}
          onPointerCancel={onPointerUp}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          ref={handleRef}
          title={label}
          type="button"
        >
          <CurtainTab />
        </button>
      </div>
      {/* The curtain itself hangs from the stage (the strip's top edge), not from the tab. */}
      {openKey ? (
        <div className={curtain.frame} key={openKey} ref={frameRef} style={{ opacity: 0 }}>
          {theme ? (
            <LabIntro onSkip={close} onTimelineEnd={close} paused={!playing} replay theme={theme} />
          ) : (
            <WhatWeDoCurtain onClose={close} onEnd={close} paused={!playing} />
          )}
          <span aria-hidden="true" className={curtain.hem} />
          <span aria-hidden="true" className={curtain.frameTab}>
            <CurtainTab />
          </span>
        </div>
      ) : null}
    </>
  );
}
