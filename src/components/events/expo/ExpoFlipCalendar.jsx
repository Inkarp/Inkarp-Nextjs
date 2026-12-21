"use client";

import { Fragment, useSyncExternalStore } from "react";
import { FiClock } from "react-icons/fi";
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
// organiser has not given an opening hour), split for the timer.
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

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// The calendar page for the show's days, from its "YYYY-MM-DD" dates. Worked
// out by hand (no Intl), so the server and the browser print the same text.
function calendarPage(show) {
  const parse = (iso) => {
    const [year, month, day] = iso.split("-").map(Number);
    return { year, month, day, weekday: WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()] };
  };
  const start = parse(show.startsOn);
  const end = parse(show.endsOn ?? show.startsOn);
  const oneMonth = start.month === end.month && start.year === end.year;
  const oneDay = oneMonth && start.day === end.day;
  return {
    month: oneMonth ? MONTHS[start.month - 1] : `${MONTHS[start.month - 1]}–${MONTHS[end.month - 1]}`,
    year: end.year,
    days: oneDay ? `${start.day}` : `${start.day}–${end.day}`,
    weekdays: oneDay ? start.weekday : `${start.weekday} – ${end.weekday}`,
  };
}

function Reading({ label, value }) {
  return (
    <span className={styles.reading}>
      <span className={styles.value}>{value == null ? "––" : String(value).padStart(2, "0")}</span>
      <span className={styles.unit}>{label}</span>
    </span>
  );
}

/**
 * The show on a desk calendar page (month, days, weekdays), with the
 * countdown beside it on a matching page: the same ink outline and red head
 * ("Opens in"), days, hours, minutes and seconds in the calendar's figures,
 * the red colons blinking with the seconds. The countdown is shown until the
 * first day begins; after that only the calendar page stays (the status chip
 * under it says "On now" or "Completed").
 */
export default function ExpoFlipCalendar({ show, className = "" }) {
  const second = useSyncExternalStore(subscribeSecond, secondNow, () => null);
  const left = timeLeft(show, second);
  // Server HTML and the first client paint: the timer with its display blank.
  const counting = second == null || left != null;
  const page = calendarPage(show);

  const startDay = new Date(`${show.startsOn}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  const spoken = left ? `${left.days} days, ${left.hours} hours and ${left.minutes} minutes left until ${startDay}` : `Time left until ${startDay}`;
  const readings = [
    { label: "Days", value: left?.days },
    { label: "Hrs", value: left?.hours },
    { label: "Min", value: left?.minutes },
    { label: "Sec", value: left?.seconds },
  ];

  return (
    <div className={`${styles.root} ${counting ? "" : styles.dateOnly} ${className}`}>
      <p className={styles.caption}>Show dates</p>
      {counting ? <p className={styles.caption}>Countdown</p> : null}

      <div className={styles.pad}>
        <span aria-hidden="true" className={styles.stack} />
        <time className={styles.leaf} dateTime={show.startsOn}>
          <span className="sr-only">{show.dateLabel}</span>
          <span aria-hidden="true" className={styles.head}>
            {page.month} {page.year}
          </span>
          <span aria-hidden="true" className={styles.days}>
            {page.days}
          </span>
          <span aria-hidden="true" className={styles.weekdays}>
            {page.weekdays}
          </span>
        </time>
        <span aria-hidden="true" className={styles.rings} />
      </div>

      {counting ? (
        <div className={styles.timer}>
          <span aria-hidden="true" className={styles.stack} />
          <div className={styles.leaf}>
            <span aria-hidden="true" className={`${styles.head} ${styles.timerHead}`}>
              <FiClock className="size-[11px]" />
              Opens in
            </span>
            <div aria-label={spoken} className={styles.readout} data-blink={second != null && second % 2 === 1 ? "" : undefined} role="img">
              {readings.map((reading, index) => (
                <Fragment key={reading.label}>
                  {index ? (
                    // Built like a reading (figures row, units row) so the dots sit level with the figures.
                    <span aria-hidden="true" className={styles.reading}>
                      <span className={styles.colon} />
                      <span className={styles.unit}>{"\u00A0"}</span>
                    </span>
                  ) : null}
                  <Reading label={reading.label} value={reading.value} />
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
