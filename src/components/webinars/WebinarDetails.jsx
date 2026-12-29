"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { FiArrowRight, FiCalendar, FiX } from "react-icons/fi";
import { brandStyle, calendarUrl } from "./webinarView";
import WebinarTopicIcon from "./WebinarTopicIcon";
import styles from "./WebinarDetails.module.css";

/** Date, time and "Online" in one line, e.g. "Tuesday, 12 January 2027 · 9:30 PM IST". */
export function whenLabel(when) {
  return `${when.weekday}, ${when.day} ${when.month} ${when.year}${when.hasTime ? ` · ${when.time} IST` : ""}`;
}

export default function WebinarDetails({ item, onClose, onRegister }) {
  const dialogRef = useRef(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const stops = [...dialog.querySelectorAll("a[href], button")];
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div aria-labelledby={headingId} aria-modal="true" className={styles.panel} ref={dialogRef} role="dialog" style={brandStyle(item.brand)} tabIndex={-1}>
        <header className={styles.head}>
          <span className={styles.icon}>
            <WebinarTopicIcon kind={item.icon} />
          </span>
          <div className={styles.headText}>
            <Image alt={item.brand.label} className={styles.logo} height={32} src={item.logo} width={96} />
            <h2 className={styles.title} id={headingId}>{item.title}</h2>
            <p className={styles.when}>
              <FiCalendar aria-hidden="true" />
              {item.sessions.map(whenLabel).join(" and ")}
            </p>
          </div>
          <button aria-label="Close webinar details" className={styles.close} onClick={onClose} type="button">
            <FiX aria-hidden="true" size={20} />
          </button>
        </header>
        <div className={styles.body} dangerouslySetInnerHTML={{ __html: item.webinar.details }} />
        {item.upcoming ? (
          <footer className={styles.foot}>
            <a className={styles.secondary} href={calendarUrl(item)} rel="noreferrer" target="_blank">
              Add to calendar
            </a>
            <button className={styles.primary} onClick={() => onRegister(item)} type="button">
              Register now
              <FiArrowRight aria-hidden="true" />
            </button>
          </footer>
        ) : null}
      </div>
    </div>
  );
}
