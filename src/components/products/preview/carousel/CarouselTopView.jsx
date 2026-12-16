"use client";

import { useId } from "react";
import styles from "./TurnTheCarousel.module.css";

/**
 * The Carousel 12 Plus seen from above, drawn from the page's own features:
 * twelve tubes the same distance from the hotplate's central magnet, a
 * cross-shaped stir bar in each turning at one speed, the two-piece
 * insulating plate, the radial gas lines to every tube, and the optional
 * cooling reservoir as a ring round the outside. Decorative (aria-hidden):
 * the words beside it say the same.
 *
 * part   lights one part: tubes, stir, heat, cool, liquid, insulation, gas
 * mode   base, hot (with heat 0–1), brief, or cold (the reservoir fitted)
 * reveal the tubes fill one after another the first time it comes on screen
 * The carousel turns by the CSS variable --turn, set by the section.
 */
const CENTRE = 200;
const RING = 148;
// Coordinates to two places, so the server and the browser write the same.
const at = (offset) => (CENTRE + offset).toFixed(2);

function annulusHalf(top, outer, inner) {
  const sweep = top ? 1 : 0;
  const y = CENTRE + (top ? -1 : 1);
  return [
    `M ${CENTRE - outer} ${y}`,
    `A ${outer} ${outer} 0 0 ${sweep} ${CENTRE + outer} ${y}`,
    `L ${CENTRE + inner} ${y}`,
    `A ${inner} ${inner} 0 0 ${1 - sweep} ${CENTRE - inner} ${y}`,
    "Z",
  ].join(" ");
}

export default function CarouselTopView({ part = null, mode = "base", heat = 0, positions = 12, reveal = false, className = "" }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tubes = Array.from({ length: positions }, (_, index) => {
    const angle = (index / positions) * Math.PI * 2 - Math.PI / 2;
    return { index, angle, x: at(RING * Math.cos(angle)), y: at(RING * Math.sin(angle)) };
  });

  return (
    <svg
      aria-hidden="true"
      className={`${styles.view} ${className}`}
      data-mode={mode}
      data-part={part ?? undefined}
      data-reveal={reveal ? "" : undefined}
      focusable="false"
      style={{ "--heat": heat }}
      viewBox="0 0 400 400"
    >
      <defs>
        <radialGradient id={`${id}-heat`}>
          <stop offset="0%" stopColor="#be0010" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#be0010" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#be0010" stopOpacity="0" />
        </radialGradient>
        <pattern height="14" id={`${id}-frost`} patternUnits="userSpaceOnUse" width="14">
          <path d="M7 3v8M3 7h8" stroke="#2f7fbf" strokeLinecap="round" strokeWidth="1.1" />
        </pattern>
      </defs>

      {/* The optional cooling reservoir round the outside. */}
      <g className={styles.reservoir}>
        <circle cx={CENTRE} cy={CENTRE} fill={`url(#${id}-frost)`} r="197" />
        <circle className={styles.reservoirRim} cx={CENTRE} cy={CENTRE} r="197" />
      </g>

      {/* The hotplate, and its heat. */}
      <circle className={styles.plate} cx={CENTRE} cy={CENTRE} r="184" />
      <circle className={styles.heat} cx={CENTRE} cy={CENTRE} fill={`url(#${id}-heat)`} r="182" />

      {/* The removable two-piece insulating plate. */}
      <path className={styles.insulation} d={annulusHalf(true, 178, 118)} />
      <path className={styles.insulation} d={annulusHalf(false, 178, 118)} />

      {/* The hotplate's central magnet, under everything, turning. */}
      <g transform={`translate(${CENTRE} ${CENTRE})`}>
        <g className={styles.magnet}>
          <rect height="12" rx="6" width="56" x="-28" y="-6" />
          <rect className={styles.magnetPole} height="12" rx="6" width="28" x="0" y="-6" />
        </g>
      </g>

      {/* The carousel: reflux head hub, radial gas lines, twelve tubes. */}
      <g className={styles.ring}>
        <circle className={styles.track} cx={CENTRE} cy={CENTRE} r={RING} />
        {tubes.map((tube) => (
          <line
            className={styles.gas}
            key={`gas-${tube.index}`}
            x1={at(36 * Math.cos(tube.angle))}
            x2={at((RING - 24) * Math.cos(tube.angle))}
            y1={at(36 * Math.sin(tube.angle))}
            y2={at((RING - 24) * Math.sin(tube.angle))}
          />
        ))}
        <circle className={styles.hub} cx={CENTRE} cy={CENTRE} r="34" />
        <circle className={styles.hubInner} cx={CENTRE} cy={CENTRE} r="12" />
        {tubes.map((tube) => (
          <g key={`tube-${tube.index}`} transform={`translate(${tube.x} ${tube.y})`}>
            <circle className={styles.glass} r="22" />
            <circle className={styles.liquid} r="17" style={{ "--i": tube.index }} />
            <g className={styles.stir}>
              <rect height="4" rx="2" width="20" x="-10" y="-2" />
              <rect height="20" rx="2" width="4" x="-2" y="-10" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
