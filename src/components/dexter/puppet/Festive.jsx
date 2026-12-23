import { getCampaignPreview, getStripCampaigns, todayInIndia } from "@/data/campaigns";
import { DEXTER_FESTIVE, DEXTER_PLACES } from "@/data/dexter";
import styles from "./Festive.module.css";

/**
 * How Dexter dresses today: the look of the campaign the homepage strip is
 * showing (DEXTER_FESTIVE), plus the festival's name for his wish. Follows the
 * same preview links as the strip (/?campaign=diwali-2026). Browser only.
 */
export function festiveToday() {
  const campaigns = getCampaignPreview(window.location.search)?.slides ?? getStripCampaigns(todayInIndia());
  const dressed = campaigns.find((campaign) => DEXTER_FESTIVE[campaign.variant]);
  return {
    ...DEXTER_FESTIVE[dressed?.variant],
    name: campaigns.find((campaign) => campaign.type === "festival")?.title,
  };
}

const LOOK_KEY = "inkarp-chat-look";
const LOOKS = ["edge", "stage", "previous"];

/**
 * How the chat button looks: Dexter behind the edge of the screen ("edge"),
 * Dexter on his little stage ("stage") or the previous button ("previous"). It
 * is the one set in DEXTER_PLACES, unless a preview link (?chat=stage) chose
 * another. The choice lasts for that browser tab. Browser only.
 */
export function chatLook() {
  const asked = new URLSearchParams(window.location.search).get("chat");
  let look = LOOKS.includes(asked) ? asked : null;
  try {
    if (look) window.sessionStorage.setItem(LOOK_KEY, look);
    else look = window.sessionStorage.getItem(LOOK_KEY);
  } catch {
    // Private mode: the link still works, for that page.
  }
  return LOOKS.includes(look) ? look : DEXTER_PLACES.chat;
}

const SWAG = 34; // width of one loop of the wire, in the svg's own units
const BULBS = [[6.5, 6.6], [17, 9.2], [27.5, 6.6]];

/** A string of lights along an edge, as wide as its box. `id` keeps two on one page apart. */
export function Lights({ className, colors, id, viewBox }) {
  const loops = colors.length; // long enough for every colour to come round
  const strings = [0, 1].map((turn) => (
    <pattern height="16" id={`${id}-${turn}`} key={turn} patternUnits="userSpaceOnUse" width={SWAG * loops} x="0" y="0">
      {Array.from({ length: loops }, (_, loop) => (
        <g key={loop} transform={`translate(${loop * SWAG} 0)`}>
          {turn ? null : <path className={styles.wire} d={`M0 1Q${SWAG / 2} 13 ${SWAG} 1`} />}
          {BULBS.map(([x, y], index) => {
            const bulb = loop * BULBS.length + index;
            if (bulb % 2 !== turn) return null;
            const color = colors[bulb % colors.length];
            return (
              <g key={x}>
                <circle cx={x} cy={y + 2.2} fill={color} opacity=".32" r="4.4" />
                <ellipse cx={x} cy={y + 2.2} fill={color} rx="2.1" ry="2.7" />
                <circle cx={x - 0.7} cy={y + 1.3} fill="#fff" opacity=".8" r=".7" />
              </g>
            );
          })}
        </g>
      ))}
    </pattern>
  ));
  return (
    <svg aria-hidden="true" className={`${styles.lights} ${className ?? ""}`} preserveAspectRatio="none" viewBox={viewBox}>
      <defs>{strings}</defs>
      <rect fill={`url(#${id}-0)`} height="16" width="100%" />
      <rect className={styles.twinkle} fill={`url(#${id}-1)`} height="16" width="100%" />
    </svg>
  );
}

/** Snow lying along the top of the little stage. */
export function SnowCap({ className }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 144 20">
      <path
        d="M2 13C0 7 6 4 13 5 20 0 33 1 39 4 48 0 60 0 67 3 76-1 90 0 96 4 105 0 119 1 125 5 134 3 144 6 142 13 141 18 136 17 134 14 131 12 127 13 126 16 124 20 119 19 118 15 112 12 100 12 92 13 90 17 85 17 84 13 72 11 62 12 52 13 50 18 44 19 42 14 34 12 26 12 20 14 18 18 13 17 12 14 9 17 3 18 2 13Z"
        fill="#fff"
      />
      <path d="M8 9C30 5 50 7 72 5 96 7 118 5 136 9" fill="none" opacity=".55" stroke="#cfe0f2" strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  );
}

/** A flurry around him while he makes his wish. */
export function Flurry({ className }) {
  return (
    <span aria-hidden="true" className={`${styles.flurry} ${className ?? ""}`}>
      {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
    </span>
  );
}
