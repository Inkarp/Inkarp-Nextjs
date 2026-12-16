"use client";

import { useEffect, useRef, useState } from "react";
import { FiActivity, FiArrowLeft, FiArrowRight, FiBookOpen, FiCheck, FiCoffee, FiCpu, FiDroplet, FiThermometer } from "react-icons/fi";
import { useReducedMotion } from "@/components/our-story-preview/motion";
import LeadText from "@/components/products/sections/LeadText";
import SectionDisclaimer from "@/components/products/sections/SectionDisclaimer";
import SectionHeader from "@/components/products/sections/SectionHeader";
import styles from "./TurnTheCarousel.module.css";

/**
 * The Industry Explorer as a carousel: the page's industries as cards that
 * turn past, the one in front open and its neighbours angled away either
 * side. The same tabs as the live explorer pick one; the arrows turn a step;
 * on screen it turns by itself, pausing while it is pointed at or has focus.
 * Phones and reduced motion: one card at a time. Same words, icons and
 * disclaimer as the live section.
 */
const ICONS = { pill: FiActivity, flask: FiThermometer, school: FiBookOpen, coffee: FiCoffee, droplet: FiDroplet, cpu: FiCpu };
const DISCLAIMER =
  "Application highlights are indicative summaries based on manufacturer-published capabilities. Confirm specifics for your samples and safety requirements with Inkarp.";
const TURN_MS = 4500;

export default function IndustryCarousel({ data }) {
  const industries = data?.industries ?? [];
  const count = industries.length;
  const rootRef = useRef(null);
  const reduced = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const active = ((turn % count) + count) % count;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !onScreen || count < 2) return undefined;
    const timer = window.setInterval(() => setTurn((value) => value + 1), TURN_MS);
    return () => window.clearInterval(timer);
  }, [reduced, paused, onScreen, count]);

  if (!count) return null;
  // A card's place from the one in front, the short way round: -2 … 2.
  const offset = (index) => {
    let delta = index - active;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    return delta;
  };
  const choose = (index) => setTurn((value) => value + offset(index));

  return (
    <section className={styles.industries} id="industries" ref={rootRef}>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <SectionHeader description={data.description} eyebrow={data.eyebrow ?? "Applications explorer"} title={data.title} />

        <div
          className={styles.industryStage}
          onBlur={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div aria-label={data.title} className={styles.industryTabs} role="tablist">
            {industries.map((industry, index) => {
              const Icon = ICONS[industry.icon] ?? FiActivity;
              return (
                <button
                  aria-controls="industry-panel"
                  aria-selected={index === active}
                  key={industry.name}
                  onClick={() => choose(index)}
                  role="tab"
                  type="button"
                >
                  <Icon aria-hidden="true" />
                  {industry.name}
                </button>
              );
            })}
          </div>

          <div className={styles.industryRingBox}>
            <div className={styles.industryRing}>
              {industries.map((industry, index) => {
                const Icon = ICONS[industry.icon] ?? FiActivity;
                const on = index === active;
                return (
                  <article
                    aria-hidden={on ? undefined : true}
                    aria-labelledby={on ? "industry-panel-title" : undefined}
                    className={styles.industryCard}
                    data-on={on ? "" : undefined}
                    id={on ? "industry-panel" : undefined}
                    key={industry.name}
                    role={on ? "tabpanel" : undefined}
                    style={{ "--d": offset(index), "--ad": Math.abs(offset(index)) }}
                  >
                    <span className={styles.industryIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span className={styles.industryCount}>
                      {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                    </span>
                    <h3 id={on ? "industry-panel-title" : undefined}>{industry.name}</h3>
                    {industry.note ? (
                      <p className={styles.industryNote}>
                        <LeadText text={industry.note} />
                      </p>
                    ) : null}
                    {industry.bullets?.length ? (
                      <ul>
                        {industry.bullets.map((bullet) => (
                          <li key={bullet}>
                            <FiCheck aria-hidden="true" />
                            <span>
                              <LeadText text={bullet} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>

          <div className={styles.industryArrows}>
            <button aria-label="Previous industry" onClick={() => setTurn((value) => value - 1)} type="button">
              <FiArrowLeft aria-hidden="true" />
            </button>
            <span aria-hidden="true" className={styles.industryDots}>
              {industries.map((industry, index) => (
                <span data-on={index === active ? "" : undefined} key={industry.name} />
              ))}
            </span>
            <button aria-label="Next industry" onClick={() => setTurn((value) => value + 1)} type="button">
              <FiArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <SectionDisclaimer>{data.disclaimer ?? DISCLAIMER}</SectionDisclaimer>
      </div>
    </section>
  );
}
