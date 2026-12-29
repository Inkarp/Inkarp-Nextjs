"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PAGE_READY_EVENT } from "@/components/common/pageLoaderScript";
import curtain from "./Curtain.module.css";
import CurtainTab from "./CurtainTab";
import { setStripTop } from "./curtainStage";
import { advanceHeroEntrance } from "./heroEntrance";
import { LAB_INTRO_STORAGE_KEY } from "./labIntroSession";

// A drag counts once the tab has moved this far (shorter is a tap).
const DRAG_START_PX = 6;
// Let go past this share of the way down and the strip drops the rest.
const OPEN_AT = 0.22;
// Scrolling the page further than this shrinks it.
const SCROLL_CLOSE_PX = 4;
// Pulled down, it stays this long before it shrinks by itself.
const PULL_HOLD_MS = 4000;

// While the strip is stretched the floating widgets (chat, scroll-to-top) and
// the webinar strip (which holds its countdown meanwhile) step aside.
const FLOATS_HIDDEN_CSS = `body[data-curtain-down] :is([data-floating-widget],[data-webinar-notice]){visibility:hidden!important}`;

const easeOut = (t) => 1 - (1 - t) ** 3;
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** The strip's opening animation (CSS, `.opening`), if it is running. */
function openingAnimation(strip) {
  return strip?.getAnimations?.().find((animation) => animation.animationName?.includes("stripOpen")) ?? null;
}

/**
 * The homepage campaign strip as its own curtain. With `curtain`:
 *
 * - The opening (first homepage visit of a browser session): the strip starts
 *   stretched from its top edge to the bottom of the screen, showing its own
 *   design big, holds, and shrinks back into the normal strip. It is CSS-timed
 *   (`.opening`), so it plays before any JavaScript has loaded and ends even
 *   without it. Using the page (a click, the wheel, a scroll, a key) shrinks it
 *   at once.
 * - The candy-cane tab under its wavy edge: pull it down (or tap it) and the
 *   strip stretches again; it shrinks after a few seconds, or when the page is
 *   used.
 *
 * Without `curtain` it is just the strip. `sectionRef` is shared with the
 * caller; `children` is the design.
 */
export default function StripCurtain({ curtain: enabled = false, empty = false, label, sectionRef, className = "", children, ...sectionProps }) {
  const [opening, setOpening] = useState(enabled && !empty);
  const [down, setDown] = useState(false);
  const handleRef = useRef(null);
  const boxRef = useRef({ top: 0, height: 0 });
  const progressRef = useRef(0);
  const frameIdRef = useRef(0);
  const holdRef = useRef(0);
  const dragRef = useRef(null);
  const ignoreClickUntilRef = useRef(0);
  const openRef = useRef(false);
  const closingRef = useRef(false);

  // ---- The opening ----------------------------------------------------------
  // Decided once per mount ("play" or "skip"): a ref, because React's dev mode
  // runs the effect twice and the second run would find the session flag set.
  const decisionRef = useRef(null);
  useLayoutEffect(() => {
    if (!opening) return undefined;
    const strip = sectionRef.current;
    const animation = openingAnimation(strip);
    if (decisionRef.current === null) {
      let seen = false;
      try {
        seen = Boolean(window.sessionStorage.getItem(LAB_INTRO_STORAGE_KEY));
      } catch {
        seen = false;
      }
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const landing = performance.getEntriesByType?.("navigation")?.[0];
      // A client-side navigation back to the homepage is not "opening the website".
      const landedOnHome = !landing || new URL(landing.name).pathname === "/";
      // Seen this session: the <head> guard (LAB_INTRO_SEEN_SCRIPT) already
      // stopped it. On a slow connection it may also be over before this runs.
      const play = !seen && !reducedMotion && landedOnHome && animation && animation.playState !== "finished";
      decisionRef.current = play ? "play" : "skip";
      if (play) {
        try {
          window.sessionStorage.setItem(LAB_INTRO_STORAGE_KEY, "1");
        } catch {
          // Private mode: it simply opens again on the next homepage load.
        }
      }
    }
    if (decisionRef.current === "skip" || !animation) {
      setOpening(false);
      return undefined;
    }

    const body = document.body;
    body.dataset.curtainDown = "";
    // The travelling flask waits for this to clear (FlaskJourney).
    body.dataset.labIntro = "playing";

    // Shrink now: jump to the end of the hold (already shrinking: let it finish).
    // The hero's entrance, timed off the same hold, moves on with it.
    const shrink = () => {
      const running = openingAnimation(strip);
      if (!running) return;
      const { delay } = running.effect.getTiming();
      if (running.currentTime < delay) {
        const skipped = delay - running.currentTime;
        running.currentTime = delay;
        advanceHeroEntrance(skipped);
      }
    };
    const onKeyDown = () => shrink();
    const onScroll = () => {
      if (window.scrollY > SCROLL_CLOSE_PX) shrink();
    };

    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      delete body.dataset.curtainDown;
      delete body.dataset.labIntro;
      setOpening(false);
    };
    const onAnimationEnd = (event) => {
      if (event.target === strip && event.animationName.includes("stripOpen")) end();
    };

    window.addEventListener("pointerdown", shrink, { passive: true });
    window.addEventListener("wheel", shrink, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    strip.addEventListener("animationend", onAnimationEnd);
    // In case animationend never comes (the tab hidden, the animation removed).
    const { delay, duration } = animation.effect.getTiming();
    let fallback = 0;
    const startFallback = () => {
      fallback = window.setTimeout(end, Number(delay) + Number(duration) + 1000);
    };
    // The opening waits for the page loader to leave, so its clock does too.
    if (document.documentElement.hasAttribute("data-page-loading")) {
      window.addEventListener(PAGE_READY_EVENT, startFallback, { once: true });
    } else {
      startFallback();
    }

    return () => {
      window.removeEventListener("pointerdown", shrink);
      window.removeEventListener("wheel", shrink);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      strip.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener(PAGE_READY_EVENT, startFallback);
      window.clearTimeout(fallback);
      if (!ended) {
        delete body.dataset.curtainDown;
        delete body.dataset.labIntro;
      }
    };
    // Runs once: when the opening ends, `opening` turns false and nothing restarts it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The page was rendered with a strip, but this browser finds none for today
  // (an hourly page just after a campaign ended, a preview link): nothing is
  // left to open, so the hero's entrance need not wait for it.
  useEffect(() => {
    if (!empty) return;
    const animation = openingAnimation(sectionRef.current);
    if (!animation) return;
    const { delay } = animation.effect.getTiming();
    if (animation.currentTime < delay) advanceHeroEntrance(delay - animation.currentTime);
  }, [empty, sectionRef]);

  // ---- The pull ---------------------------------------------------------------
  // How far the tab travels from the strip's bottom edge to the screen's.
  const travel = useCallback(() => {
    const { top, height } = boxRef.current;
    return Math.max(1, window.innerHeight - top - height);
  }, []);

  const paint = useCallback(
    (progress) => {
      progressRef.current = progress;
      sectionRef.current?.style.setProperty("--strip-open", progress.toFixed(4));
    },
    [sectionRef],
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
    boxRef.current = setStripTop(sectionRef.current) ?? { top: 0, height: 0 };
    progressRef.current = 0;
    closingRef.current = false;
    openRef.current = true;
    sectionRef.current?.setAttribute("data-strip-down", "");
    document.body.dataset.curtainDown = "";
    setDown(true);
  }, [sectionRef]);

  const finish = useCallback(() => {
    window.clearTimeout(holdRef.current);
    openRef.current = false;
    closingRef.current = false;
    const strip = sectionRef.current;
    strip?.style.removeProperty("--strip-open");
    strip?.removeAttribute("data-strip-down");
    delete document.body.dataset.curtainDown;
    setDown(false);
  }, [sectionRef]);

  const close = useCallback(() => {
    if (!openRef.current || closingRef.current) return;
    closingRef.current = true;
    window.clearTimeout(holdRef.current);
    // The page may have scrolled while it was down; it keeps reaching the
    // bottom of the screen as it shrinks.
    boxRef.current = setStripTop(sectionRef.current) ?? boxRef.current;
    const from = progressRef.current;
    tween(Math.max(200, 1000 * from), (t) => paint(from * (1 - easeInOut(t))), finish);
  }, [finish, paint, sectionRef, tween]);

  const open = useCallback(() => {
    if (!openRef.current) begin();
    const from = progressRef.current;
    tween(
      Math.max(280, 850 * (1 - from)),
      (t) => paint(from + (1 - from) * easeOut(t)),
      () => {
        holdRef.current = window.setTimeout(close, PULL_HOLD_MS);
      },
    );
  }, [begin, close, paint, tween]);

  // While it is down, using the page shrinks it: a key, a click or tap
  // anywhere (the strip included), the mouse wheel, or scrolling.
  useEffect(() => {
    if (!down) return undefined;
    const scrollFrom = window.scrollY;
    const onKeyDown = (event) => {
      if (event.key !== "Tab") close();
    };
    const onPointerDown = (event) => {
      if (!handleRef.current?.contains(event.target)) close();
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
  }, [close, down]);

  useEffect(
    () => () => {
      window.cancelAnimationFrame(frameIdRef.current);
      window.clearTimeout(holdRef.current);
      if (openRef.current) delete document.body.dataset.curtainDown;
    },
    [],
  );

  const onPointerDown = (event) => {
    if (event.button !== 0 || openRef.current || opening) return;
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
    paint(Math.min(1, Math.max(0, pulled / travel())));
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

  // A tap (or Enter) opens it; on a stretched strip it shrinks it.
  const onClick = () => {
    if (performance.now() < ignoreClickUntilRef.current || opening) return;
    if (openRef.current) close();
    else open();
  };

  const classes = [
    curtain.strip,
    empty ? curtain.empty : "",
    enabled && !empty ? curtain.hemmed : "",
    opening ? curtain.opening : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      {...sectionProps}
      className={classes}
      // Fixed for the page's life: the hero's entrance waits for the opening
      // when the strip is a curtain (HeroEntrance.module.css).
      data-strip-curtain={enabled && !empty ? "" : undefined}
      data-strip-opening={opening ? "" : undefined}
      ref={sectionRef}
    >
      {empty ? null : (
        <div className={curtain.skin}>
          <div className={curtain.paint}>{children}</div>
          {enabled ? (
            <>
              {/* React hoists this into <head> once; it only bites while the flag is on. */}
              <style href="curtain-floats" precedence="default">
                {FLOATS_HIDDEN_CSS}
              </style>
              <span aria-hidden="true" className={curtain.hem} />
              <button
                aria-expanded={down}
                aria-label={label}
                className={curtain.handle}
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
            </>
          ) : null}
        </div>
      )}
    </section>
  );
}
