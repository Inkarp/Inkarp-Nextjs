"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./ExpoFlipCalendar.module.css";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// The second, read on the client only (null in the server HTML), so the
// count never bakes the build time into the page or mismatches on hydration.
function subscribeSecond(onChange) {
  const timer = window.setInterval(onChange, SECOND);
  return () => window.clearInterval(timer);
}
const secondNow = () => Math.floor(Date.now() / SECOND);

// The time left until the first day of the show begins (midnight IST; the
// organiser has not given an opening hour), split for the four pads.
function timeLeft(show, second) {
  if (second == null) return null;
  const left = Date.parse(`${show.startsOn}T00:00:00+05:30`) - second * SECOND;
  if (left <= 0) return null;
  return {
    days: Math.floor(left / DAY),
    hours: Math.floor((left % DAY) / HOUR),
    minutes: Math.floor((left % HOUR) / MINUTE),
    seconds: Math.floor((left % MINUTE) / SECOND),
  };
}

const pad = (value) => (value == null ? "" : String(value).padStart(2, "0"));

/**
 * One desk calendar pad: two rings at the top, a red head with the unit, the
 * number on the page. When the number changes the old page flips up over the
 * rings and the new one is underneath. The first fill flips a blank page away.
 */
function Pad({ label, value }) {
  const [page, setPage] = useState({ shown: value, previous: value, flips: 0 });
  // Storing the previous number while rendering (React's pattern for
  // "information from previous renders"), so the old page can flip away.
  if (value !== page.shown) setPage({ shown: value, previous: page.shown, flips: page.flips + 1 });

  return (
    <div className={styles.pad}>
      <span aria-hidden="true" className={styles.stack} />
      <span className={styles.leaf}>
        <span className={styles.head}>{label}</span>
        <span className={styles.number}>{pad(page.shown)}</span>
      </span>
      {page.flips > 0 ? (
        <span aria-hidden="true" className={styles.flip} key={page.flips}>
          <span className={`${styles.leaf} ${styles.face}`}>
            <span className={styles.head}>{label}</span>
            <span className={styles.number}>{pad(page.previous)}</span>
          </span>
          <span className={`${styles.leaf} ${styles.face} ${styles.back}`} />
        </span>
      ) : null}
      <span aria-hidden="true" className={styles.rings} />
    </div>
  );
}

/**
 * The countdown to a show as four desk calendar pads (days, hours, minutes,
 * seconds) that flip their pages as the time goes down. Shown until the first
 * day begins; nothing after that (the status chip says "On now").
 */
export default function ExpoFlipCalendar({ show, className = "" }) {
  const second = useSyncExternalStore(subscribeSecond, secondNow, () => null);
  const left = timeLeft(show, second);
  // Server HTML and the first client paint: the pads with blank pages.
  if (second != null && !left) return null;

  const startDay = new Date(`${show.startsOn}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  const spoken = left ? `${left.days} days, ${left.hours} hours and ${left.minutes} minutes left until ${startDay}` : `Time left until ${startDay}`;

  return (
    <div className={`${styles.root} ${className}`}>
      {/* The date itself is given once, under the calendar. */}
      <p className={styles.caption}>Countdown to the show</p>
      <div aria-label={spoken} className={styles.pads} role="img">
        <Pad label="Days" value={left?.days} />
        <Pad label="Hrs" value={left?.hours} />
        <Pad label="Min" value={left?.minutes} />
        <Pad label="Sec" value={left?.seconds} />
      </div>
    </div>
  );
}
