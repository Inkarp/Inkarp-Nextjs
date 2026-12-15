"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import { clamp01, useReducedMotion, useScrollFrame } from "@/components/our-story-preview/motion";
import { ItemLink, ItemVisual, useExpoStatus, useMinute } from "./expoParts";
import styles from "./ExpoBoard.module.css";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

// The board's lines; `read` is what a screen reader hears. The venue line
// leaves out the city, which has its own line; the hall line only when the
// show has a hall.
function boardRows(show) {
  const venue = show.venue.endsWith(`, ${show.city}`) ? show.venue.slice(0, -(show.city.length + 2)) : show.venue;
  const hall = show.hall?.replace(/^hall\s*/i, "");
  return [
    { label: "Expo", text: show.name, read: show.name },
    { label: "City", text: show.city, read: show.city },
    { label: "Venue", text: venue, read: show.venue },
    { label: "Dates", text: `${show.shortDates.replace("–", "-")} ${show.startsOn.slice(0, 4)}`, read: show.dateLabel },
    ...(hall ? [{ label: "Hall", text: hall, read: hall }] : []),
    { label: "Stall", text: show.stall, read: show.stall, accent: true },
  ];
}

const BAR_LABELS = { upcoming: "Next expo", live: "On now", past: "Completed" };

const istClock = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });

function FlapLine({ text, row, accent = false }) {
  let col = 0;
  return (
    <span className={`${styles.line} ${accent ? styles.accent : ""}`}>
      {text
        .toUpperCase()
        .split(" ")
        .map((word, index) => (
          <span className={styles.word} key={`${word}-${index}`}>
            {[...word].map((char, charIndex) => (
              <span className={styles.cell} data-col={col++} data-flap={char} data-row={row} key={charIndex}>
                {char}
              </span>
            ))}
          </span>
        ))}
    </span>
  );
}

// Big flap digits for the countdown: they spin for a moment whenever the
// number changes, and not at all with reduced motion.
function FlapCount({ value }) {
  const reduced = useReducedMotion();
  const [spin, setSpin] = useState(null);
  useEffect(() => {
    if (reduced) return undefined;
    let spins = 0;
    const timer = window.setInterval(() => {
      spins += 1;
      if (spins > 12) {
        window.clearInterval(timer);
        setSpin(null);
        return;
      }
      setSpin([...value].map(() => String(Math.floor(Math.random() * 10))).join(""));
    }, 60);
    return () => window.clearInterval(timer);
  }, [reduced, value]);
  const shown = reduced ? value : (spin ?? value);
  return (
    <span aria-hidden="true" className={styles.bigLine}>
      {[...shown].map((digit, index) => (
        <span className={styles.bigCell} key={index}>
          {digit}
        </span>
      ))}
    </span>
  );
}

function Countdown({ show }) {
  const status = useExpoStatus(show);
  if (!status || status.state === "past") return null;
  if (status.state === "live") {
    return (
      <div className={styles.countdown}>
        <p className={styles.boardLabel}>Status</p>
        <p className={styles.liveNow}>On now</p>
      </div>
    );
  }
  const days = String(status.days).padStart(2, "0");
  return (
    <div className={styles.countdown}>
      <p className={styles.boardLabel}>Opens in</p>
      <FlapCount value={days} />
      <p className={styles.countUnit}>
        <span className="sr-only">{status.days} </span>
        {status.days === 1 ? "day" : "days"}
      </p>
    </div>
  );
}

function Clock() {
  const now = useMinute();
  return <span className="tabular-nums">{now == null ? "--:--" : istClock.format(now)} IST</span>;
}

// Every board cell shows its letter in the server HTML. With motion, once the
// board comes on screen the cells spin through letters and settle row by row.
function useFlapBoard(boardRef) {
  useEffect(() => {
    const board = boardRef.current;
    if (!board || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cells = [...board.querySelectorAll("[data-flap]")].map((cell) => ({ cell, node: cell.firstChild, final: cell.dataset.flap }));
    cells.forEach(({ node }) => {
      if (node) node.nodeValue = "";
    });
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const plan = cells.map((entry) => ({
        ...entry,
        settle: 200 + Number(entry.cell.dataset.row) * 160 + Number(entry.cell.dataset.col) * 34 + Math.random() * 140,
        last: -Infinity,
        done: false,
      }));
      const tick = (now) => {
        const elapsed = now - start;
        let busy = false;
        plan.forEach((entry) => {
          if (entry.done || !entry.node) return;
          if (elapsed >= entry.settle) {
            entry.node.nodeValue = entry.final;
            entry.done = true;
            return;
          }
          busy = true;
          if (elapsed - entry.last > 55) {
            entry.last = elapsed;
            entry.node.nodeValue = randomChar();
          }
        });
        if (busy) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.35 }
    );
    observer.observe(board);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      cells.forEach(({ node, final }) => {
        if (node) node.nodeValue = final;
      });
    };
  }, [boardRef]);
}

function Tag({ item, index, show }) {
  const body = (
    <>
      <svg aria-hidden="true" className={styles.string} viewBox="0 0 60 70">
        <path d="M30 66 C 8 50, 6 18, 30 6 C 54 18, 52 50, 30 66" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span aria-hidden="true" className={styles.hole} />
      <span className={styles.tagHead}>
        <span>
          {show.stall} · {show.city.toUpperCase()}
        </span>
        <span className="tabular-nums">
          {String(index + 1).padStart(2, "0")}/{show.display.length}
        </span>
      </span>
      <span className={styles.tagPhoto}>
        <ItemVisual item={item} sizes="200px" />
      </span>
      <span className="block px-4 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">{item.brand}</span>
      <span className="block px-4 pb-3.5 pt-0.5 text-[16px] font-semibold leading-snug text-ink">{item.name}</span>
      <span className={styles.tagFoot}>
        {item.href ? (
          <>
            View product <FiArrowRight aria-hidden="true" className="size-3.5" />
          </>
        ) : (
          "At the stall"
        )}
      </span>
    </>
  );
  return (
    <li className={styles.tag} style={{ "--tilt": `${index % 2 ? 1.6 : -1.8}deg` }}>
      {item.href ? (
        <ItemLink className={styles.tagInner} item={item}>
          {body}
        </ItemLink>
      ) : (
        <div className={styles.tagInner}>{body}</div>
      )}
    </li>
  );
}

/**
 * The departure board (Asia Labex, `layout: "board"`): the show as a
 * split-flap board whose letters spin and settle when it comes on screen,
 * with the days to opening in big flaps. Under it, once the show has a
 * display list, the instruments ride past as luggage tags: on large screens
 * with motion the belt is pinned and moves with the scroll; phones and
 * reduced motion get a row to swipe.
 */
export default function ExpoBoard({ show }) {
  const rows = boardRows(show);
  const status = useExpoStatus(show);
  const boardRef = useRef(null);
  const beltRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [current, setCurrent] = useState(0);
  useFlapBoard(boardRef);

  useScrollFrame(beltRef, (progress, belt) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) {
      track.style.transform = "";
      belt.style.removeProperty("--belt");
      return;
    }
    const t = clamp01((progress - 0.04) / 0.92);
    const travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
    track.style.transform = `translate3d(${-travel * t}px, 0, 0)`;
    belt.style.setProperty("--belt", `${-travel * t}px`);
    setCurrent(Math.min(show.display.length - 1, Math.floor(t * show.display.length)));
  });

  return (
    <div className={styles.root} data-scroll-skip>
      <section aria-labelledby="expo-title" className={styles.hall}>
        <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="sr-only" id="expo-title">
            {show.name}
          </h1>
          <dl className="sr-only">
            {rows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.read}</dd>
              </div>
            ))}
          </dl>

          <div className={styles.board} ref={boardRef}>
            <div aria-hidden="true" className={styles.boardBar}>
              <span>{BAR_LABELS[status?.state] ?? BAR_LABELS.upcoming}</span>
              <span className={styles.boardDot} />
              <Clock />
            </div>
            <div className={styles.boardBody}>
              <div aria-hidden="true" className={styles.rows}>
                {rows.map((row, index) => (
                  <div className={styles.row} key={row.label}>
                    <span className={styles.boardLabel}>{row.label}</span>
                    <FlapLine accent={row.accent} row={index} text={row.text} />
                  </div>
                ))}
              </div>
              <Countdown show={show} />
            </div>
          </div>

          {/* No register button here: the "Register now" pill at the bottom
              of the screen is on the events page for this show. */}
          {show.display.length ? (
            <a className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white hover:decoration-white" href="#expo-belt">
              {show.display.length} instruments on display
              <FiArrowDown aria-hidden="true" className="size-4" />
            </a>
          ) : null}
        </div>
      </section>

      {show.display.length ? (
        <section aria-labelledby="expo-belt-title" className={styles.belt} id="expo-belt" ref={beltRef}>
          <div className={styles.beltPin}>
            <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff4d5a]">
                  Stall {show.stall} · {show.dateLabel}
                </p>
                <h2 className="mt-3 font-display text-[28px] font-semibold tracking-tight text-white sm:text-[36px]" id="expo-belt-title">
                  On display at the stall
                </h2>
              </div>
              <p aria-hidden="true" className={styles.beltCounter}>
                <strong>{String(current + 1).padStart(2, "0")}</strong> / {show.display.length}
              </p>
            </div>
            <div className={styles.viewport} ref={viewportRef}>
              <ol className={styles.track} ref={trackRef}>
                {show.display.map((item, index) => (
                  <Tag index={index} item={item} key={`${item.brand}-${item.name}`} show={show} />
                ))}
              </ol>
            </div>
            <div aria-hidden="true" className={styles.rollers} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
