"use client";

import { useEffect, useState } from "react";
import { getCampaignPreview, getStripCampaigns, todayInIndia } from "@/data/campaigns";
import styles from "./FestiveEdges.module.css";

// The page content sits in a 90%-wide column (see the (site) layout), so the
// left and right 5% of the screen are free. While a campaign with `edges` runs
// (e.g. Christmas), those margins become two festive stripes. Decorative only:
// fixed, behind the header and every popup, and clicks pass straight through.

/** Repeatable pseudo-random numbers, so each stripe always gets the same snowfall. */
function seeded(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const CRYSTALS = ["❄", "❅", "❆"];
const round = (value, places = 1) => Number(value.toFixed(places));

/**
 * Snow in three depths: fine distant flakes falling slowly, mid flakes, and
 * big crystals that turn as they fall close by. Each side has its own seed, so
 * the two stripes never fall in step.
 */
function makeSnow(seed) {
  const rand = seeded(seed);
  const layer = (count, depth, size, duration, sway) =>
    Array.from({ length: count }, () => {
      const time = round(duration[0] + rand() * (duration[1] - duration[0]));
      return {
        depth,
        left: `${round(4 + rand() * 88)}%`,
        size: round(size[0] + rand() * (size[1] - size[0])),
        duration: time,
        delay: -round(rand() * time),
        sway: `${round((rand() < 0.5 ? -1 : 1) * (sway[0] + rand() * (sway[1] - sway[0])))}px`,
        glyph: depth === "near" ? CRYSTALS[Math.floor(rand() * CRYSTALS.length)] : null,
      };
    });
  return [
    ...layer(22, "far", [2, 3.5], [16, 24], [2, 5]),
    ...layer(20, "mid", [3.5, 6.5], [10, 15], [4, 9]),
    ...layer(12, "near", [13, 22], [7.5, 11.5], [6, 12]),
  ];
}

function makeSparkles(seed) {
  const rand = seeded(seed);
  return Array.from({ length: 6 }, () => ({
    left: `${round(10 + rand() * 75)}%`,
    top: `${round(12 + rand() * 66)}%`,
    delay: `${round(rand() * 3, 2)}s`,
  }));
}

// Icicles along the top edge: x position and length, in a 100 × 30 box.
const ICICLES = [
  [6, 14], [15, 24], [24, 11], [33, 19], [43, 27], [52, 13], [61, 21], [71, 16], [80, 25], [90, 12], [97, 18],
];
const ICICLE_PATH = ICICLES.map(([x, length]) => `M${x - 3.2} 3 L${x} ${length} L${x + 3.2} 3 Z`).join(" ");

const SIDES = {
  left: { snow: makeSnow(7), sparkles: makeSparkles(31) },
  right: { snow: makeSnow(1999), sparkles: makeSparkles(463) },
};

function SnowStripe({ side }) {
  const { snow, sparkles } = SIDES[side];

  return (
    <div className={`${styles.stripe} ${styles[side]}`}>
      <svg className={styles.icicles} preserveAspectRatio="none" viewBox="0 0 100 30">
        <defs>
          <linearGradient id={`ice-${side}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#a9d4f5" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect fill="#ffffff" height="4" width="100" />
        <path d={ICICLE_PATH} fill={`url(#ice-${side})`} />
      </svg>

      {sparkles.map((sparkle, index) => (
        <i className={styles.sparkle} key={index} style={{ left: sparkle.left, top: sparkle.top, animationDelay: sparkle.delay }} />
      ))}

      {snow.map((flake, index) => (
        <i
          className={`${styles.flake} ${styles[flake.depth]}`}
          key={index}
          style={{
            left: flake.left,
            animationDuration: flake.glyph ? `${flake.duration}s, ${round(flake.duration * 0.9)}s` : `${flake.duration}s`,
            animationDelay: flake.glyph ? `${flake.delay}s, ${flake.delay}s` : `${flake.delay}s`,
            "--sway": flake.sway,
            ...(flake.glyph ? { fontSize: flake.size } : { width: flake.size, height: flake.size }),
          }}
        >
          {flake.glyph}
        </i>
      ))}

      <div className={styles.drift} />
    </div>
  );
}

const DESIGNS = {
  christmas: SnowStripe,
};

export default function FestiveEdges() {
  const [design, setDesign] = useState(null);

  useEffect(() => {
    // Every page except the homepage is built once at deploy, so the date is
    // checked here in the browser (and preview links work on any page). The
    // stripes are fixed, so appearing after load never moves the page.
    const frame = window.requestAnimationFrame(() => {
      const preview = getCampaignPreview(window.location.search);
      const slides = preview?.slides ?? getStripCampaigns(todayInIndia());
      const next = slides.find((campaign) => campaign.edges)?.edges;
      setDesign(DESIGNS[next] ? next : null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!design) return null;

  const Stripe = DESIGNS[design];
  return (
    <div aria-hidden="true" className={styles.edges} data-festive-edges={design}>
      <Stripe side="left" />
      <Stripe side="right" />
    </div>
  );
}
