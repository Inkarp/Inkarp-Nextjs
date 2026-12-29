"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { FiCalendar, FiClock, FiMinus, FiPlus } from "react-icons/fi";
import { brandCounts, brandStyle, calendarUrl, countdownTo, daysLeftLabel, groupByMonth } from "./webinarView";
import useNow from "./useNow";
import RegisterForm from "./RegisterForm";
import WebinarDetails from "./WebinarDetails";
import WebinarTopicIcon from "./WebinarTopicIcon";
import styles from "./WebinarParts.module.css";

const PAST_FIRST = 8;

/** The details window and the registration form, one at a time. */
export function useWebinarDialogs() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const showDetails = useCallback((item) => setOpen({ kind: "details", item }), []);
  const register = useCallback((item) => setOpen({ kind: "register", item }), []);

  const dialogs = open?.kind === "register" ? (
    <RegisterForm isOpen onClose={close} preselected={open.item.webinar} />
  ) : open ? (
    <WebinarDetails item={open.item} onClose={close} onRegister={register} />
  ) : null;

  return { dialogs: dialogs ? <div className={styles.dialogs}>{dialogs}</div> : null, showDetails, register };
}

/** Days, hours, minutes and seconds to `date`, ticking on its own. */
export function useCountdown(date, initialNow) {
  const { days, hours, minutes, seconds } = countdownTo(date, useNow(1000, initialNow));
  return [
    { key: "days", label: "Days", value: days, level: Math.min(1, days / 30) },
    { key: "hours", label: "Hours", value: hours, level: hours / 24 },
    { key: "minutes", label: "Minutes", value: minutes, level: minutes / 60 },
    { key: "seconds", label: "Seconds", value: seconds, level: seconds / 60 },
  ];
}

/** Brand filter and the Upcoming / Past switch. */
export function WebinarFilters({ items, brand, onBrand, tab, onTab, counts }) {
  const brands = brandCounts(items);
  return (
    <div className={styles.filters}>
      <div aria-label="Filter webinars by principal" className={styles.brands} role="group">
        <button aria-pressed={brand === "all"} className={styles.brandAll} onClick={() => onBrand("all")} type="button">
          All principals <span>({items.length})</span>
        </button>
        {brands.map((entry) => (
          <button aria-pressed={brand === entry.key} className={styles.brand} key={entry.key} onClick={() => onBrand(entry.key)} style={brandStyle(entry)} type="button">
            <Image alt={entry.label} height={24} loading="eager" src={entry.logo} width={72} />
            <span>({entry.count})</span>
          </button>
        ))}
      </div>
      <div aria-label="Upcoming or past webinars" className={styles.tabs} role="group">
        {[["upcoming", "Upcoming"], ["past", "Past"]].map(([key, label]) => (
          <button aria-pressed={tab === key} disabled={!counts[key]} key={key} onClick={() => onTab(key)} type="button">
            {label} <span>({counts[key]})</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function WebinarRow({ item, onDetails, onRegister }) {
  return (
    <li className={styles.row} data-upcoming={item.upcoming || undefined} style={brandStyle(item.brand)}>
      <span className={styles.icon}>
        <WebinarTopicIcon kind={item.icon} />
      </span>
      <div className={styles.meta}>
        <Image alt={item.brand.label} className={styles.logo} height={28} src={item.logo} width={92} />
        {item.sessions.map((when) => (
          <p className={styles.date} key={`${when.day}${when.time}`}>
            <FiClock aria-hidden="true" />
            {when.day} {when.monthShort}{when.hasTime ? ` · ${when.time} IST` : ""}
          </p>
        ))}
        {item.upcoming ? <span className={styles.left}>{daysLeftLabel(item)}</span> : null}
      </div>
      <div className={styles.text}>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <div className={styles.actions}>
        {item.upcoming ? (
          <button className={styles.primary} onClick={() => onRegister(item)} type="button">Register</button>
        ) : null}
        <button className={styles.secondary} onClick={() => onDetails(item)} type="button">Details</button>
        {item.upcoming ? (
          <a aria-label={`Add to calendar: ${item.title}`} className={styles.calendar} href={calendarUrl(item)} rel="noreferrer" target="_blank" title="Add to calendar">
            <FiCalendar aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </li>
  );
}

/** Webinars one per row under a heading for each month; long lists open in steps. */
export function WebinarRows({ items, onDetails, onRegister, empty }) {
  const [open, setOpen] = useState(false);
  if (!items.length) return <p className={styles.empty}>{empty}</p>;
  const shown = open ? items : items.slice(0, PAST_FIRST);

  return (
    <>
      {groupByMonth(shown).map((group) => (
        <section className={styles.group} key={group.label}>
          <h2 className={styles.month}>{group.label}</h2>
          <ul className={styles.rows}>
            {group.items.map((item) => (
              <WebinarRow item={item} key={item.id} onDetails={onDetails} onRegister={onRegister} />
            ))}
          </ul>
        </section>
      ))}
      {items.length > PAST_FIRST ? (
        <button aria-expanded={open} className={styles.more} onClick={() => setOpen((value) => !value)} type="button">
          {open ? <FiMinus aria-hidden="true" /> : <FiPlus aria-hidden="true" />}
          {open ? "Show fewer" : `Show all ${items.length}`}
        </button>
      ) : null}
    </>
  );
}
