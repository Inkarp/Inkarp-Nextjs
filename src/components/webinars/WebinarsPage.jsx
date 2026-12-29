"use client";

import { useState } from "react";
import Image from "next/image";
import { FiArrowRight, FiCalendar, FiClock } from "react-icons/fi";
import { brandStyle, calendarUrl, getWebinarLists } from "./webinarView";
import { whenLabel } from "./WebinarDetails";
import useNow from "./useNow";
import WebinarTopicIcon from "./WebinarTopicIcon";
import { WebinarFilters, WebinarRows, useCountdown, useWebinarDialogs } from "./WebinarParts";
import styles from "./WebinarsPage.module.css";

// The webinars page in the old website's layout: the next webinar with a
// countdown on top, principal filters, then one row per webinar, each with a
// drawing of its topic. `initialNow` comes from the server (see useNow).

function Countdown({ date, initialNow }) {
  return (
    <div className={styles.cells} role="timer">
      {useCountdown(date, initialNow).map((unit) => (
        <div className={styles.cell} data-unit={unit.key} key={unit.key}>
          <span className={styles.liquid} style={{ transform: `scaleY(${unit.level})` }} />
          <strong>{String(unit.value).padStart(2, "0")}</strong>
          <span className={styles.unit}>{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

function Hero({ item, initialNow, onDetails, onRegister }) {
  if (!item) {
    return (
      <section className={styles.hero}>
        <div className={styles.inner}>
          <div>
            <p className={styles.pill}><FiClock aria-hidden="true" /> Schedule update</p>
            <h1 className={styles.title}>New webinars coming soon</h1>
            <p className={styles.lead}>The next webinar schedule will be published here shortly. The past webinars are listed below.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.hero} style={brandStyle(item.brand)}>
      <span aria-hidden="true" className={styles.orbOne} />
      <span aria-hidden="true" className={styles.orbTwo} />
      <span aria-hidden="true" className={styles.grid} />
      <div className={styles.inner}>
        <div>
          <p className={styles.pills}>
            <span className={styles.pill}><FiClock aria-hidden="true" /> Next webinar</span>
            <span className={styles.name}>{item.brand.label}</span>
          </p>
          <h1 className={styles.title}>{item.title}</h1>
          <p className={styles.lead}>{item.description}</p>
          <p className={styles.when}>
            <FiCalendar aria-hidden="true" />
            {item.sessions.map(whenLabel).join(" and ")}, online
          </p>
          <div className={styles.actions}>
            <button className={styles.primary} onClick={() => onRegister(item)} type="button">
              Register now <FiArrowRight aria-hidden="true" />
            </button>
            <button className={styles.secondary} onClick={() => onDetails(item)} type="button">View details</button>
            <a className={styles.outline} href={calendarUrl(item)} rel="noreferrer" target="_blank">
              <FiCalendar aria-hidden="true" /> Add to calendar
            </a>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.scene}>
            <WebinarTopicIcon kind={item.icon} />
            <Image alt={item.brand.label} className={styles.logo} height={40} src={item.logo} width={120} />
          </div>
          <p className={styles.starts}>Starts in</p>
          <Countdown date={item.start} initialNow={initialNow} />
          <p className={styles.note}>Times are in Indian Standard Time</p>
        </div>
      </div>
    </section>
  );
}

export default function WebinarsPage({ initialNow }) {
  const [tab, setTab] = useState("upcoming");
  const [brand, setBrand] = useState("all");
  const { dialogs, showDetails, register } = useWebinarDialogs();
  const lists = getWebinarLists(useNow(60000, initialNow));
  const active = lists[tab].length ? tab : "past";
  const items = lists[active];
  const shown = brand === "all" ? items : items.filter((item) => item.brand.key === brand);

  return (
    <main>
      <Hero initialNow={initialNow} item={lists.upcoming[0]} onDetails={showDetails} onRegister={register} />
      <div className={styles.list}>
        <WebinarFilters
          brand={brand}
          counts={{ upcoming: lists.upcoming.length, past: lists.past.length }}
          items={items}
          onBrand={setBrand}
          onTab={(key) => {
            setTab(key);
            setBrand("all");
          }}
          tab={active}
        />
        <WebinarRows empty="No webinars for this principal right now." items={shown} key={`${active}-${brand}`} onDetails={showDetails} onRegister={register} />
      </div>
      {dialogs}
    </main>
  );
}
