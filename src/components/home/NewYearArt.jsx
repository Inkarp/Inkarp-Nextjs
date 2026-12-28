// Drawings for the New Year strip (NewYearCelebration): fireworks, lab glass
// filled with something fizzy, and gold foil number balloons. The gradients
// are shared: <NewYearDefs /> must be on the page once.

const round = (value) => Number(value.toFixed(1));

/** Streaks around 0,0, each from `from` to `to` (every other one a little less far), as one path. */
function ring(count, turn, from, to) {
  return Array.from({ length: count }, (_, i) => {
    const angle = turn + (i / count) * Math.PI * 2;
    const reach = i % 2 ? 0.84 : 1;
    const at = (r) => `${round(Math.cos(angle) * r * reach)} ${round(Math.sin(angle) * r * reach)}`;
    return `M${at(from)}L${at(to)}`;
  }).join("");
}
// Rounded line caps turn the very short streaks into dots.
const OUTER_TAILS = ring(22, 0.07, 30, 70);
const OUTER_HEADS = ring(22, 0.07, 70, 92);
const OUTER_TIPS = ring(22, 0.07, 93, 93.1);
const INNER_TAILS = ring(14, 0.2, 12, 36);
const INNER_HEADS = ring(14, 0.2, 36, 54);
const CRACKLE = ring(16, 0.31, 74, 74.1);

/** A firework at its widest, in the text colour; the CSS makes it burst open. */
export function Burst({ className }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200">
      <circle fill="url(#ny-glow)" r="100" />
      <g strokeLinecap="round">
        {/* Each streak is faint where it started and bright at its head. */}
        <path d={OUTER_TAILS} stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.6" />
        <path d={OUTER_HEADS} stroke="currentColor" strokeWidth="2.8" />
        <path d={INNER_TAILS} stroke="#fff3cf" strokeOpacity="0.45" strokeWidth="1.4" />
        <path d={INNER_HEADS} stroke="#fff3cf" strokeWidth="2.2" />
        <path d={OUTER_TIPS} stroke="#fff" strokeWidth="4" />
        <path d={CRACKLE} stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />
      </g>
    </svg>
  );
}

const FIZZ = { gold: "url(#ny-fizz-gold)", rose: "url(#ny-fizz-rose)", teal: "url(#ny-fizz-teal)" };
const GLASS = { fill: "rgba(214,232,255,0.12)", stroke: "#dcebff", strokeLinejoin: "round", strokeWidth: 2.4 };

function Bubbles({ className, at }) {
  return at.map(([cx, cy, r], index) => (
    <circle className={className} cx={cx} cy={cy} fill="#fff" fillOpacity="0.85" key={index} r={r} style={{ "--n": index }} />
  ));
}

/** A conical flask, with sparks leaving its neck. */
export function Flask({ bubbleClassName, className, fill = "gold", sparkClassName }) {
  return (
    <svg className={className} viewBox="0 0 64 88">
      <g className={sparkClassName} stroke="#ffe08a" strokeLinecap="round" strokeWidth="1.8">
        <path d="M32 13V5M27 14L23 7M37 14L41 7M23.5 17L17 13M40.5 17L47 13" />
      </g>
      <path d="M27 21V40L7.5 76Q4 84 13 84H51Q60 84 56.5 76L37 40V21" {...GLASS} />
      <path d="M17 58.5Q24.5 55.5 32 58.5T47 58.5L56.2 76Q59 82.6 51 82.8H13Q5 82.6 7.8 76Z" fill={FIZZ[fill]} />
      <Bubbles at={[[24, 77, 1.8], [33, 79, 2.3], [42, 76, 1.6], [29, 71, 1.4]]} className={bubbleClassName} />
      <path d="M23.5 21H40.5" stroke="#fff" strokeLinecap="round" strokeWidth="3.2" />
      <path d="M29.6 26V41.5L14 71" fill="none" stroke="#fff" strokeLinecap="round" strokeOpacity="0.65" strokeWidth="1.8" />
    </svg>
  );
}

/** A tall measuring cylinder. */
export function Cylinder({ bubbleClassName, className, fill = "teal" }) {
  return (
    <svg className={className} viewBox="0 0 30 88">
      <path d="M8 10V80H22V10" {...GLASS} />
      <path d="M9.2 42Q12 40 15 42T20.8 42V79H9.2Z" fill={FIZZ[fill]} />
      <Bubbles at={[[13, 74, 1.4], [17.5, 70, 1.7]]} className={bubbleClassName} />
      <path d="M16.5 22H22M18.5 30H22M16.5 38H22M18.5 46H22M16.5 54H22M18.5 62H22" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M5.5 10H24.5M4 84H26" stroke="#fff" strokeLinecap="round" strokeWidth="3" />
    </svg>
  );
}

const DIGITS = {
  0: "M21 9C8 9 8 51 21 51S34 9 21 9Z",
  2: "M9 19C9 5 33 5 33 19C33 30 9 38 9 51H34",
  7: "M8 9H33L18 51",
};

/** A gold foil balloon in the shape of a digit. */
function DigitBalloon({ digit, x }) {
  const d = DIGITS[digit];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x} 0)`}>
      <path d={d} stroke="#8a5207" strokeWidth="15" />
      <path d={d} stroke="url(#ny-foil)" strokeWidth="12.4" />
      <path d={d} stroke="#c57f12" strokeOpacity="0.55" strokeWidth="3" transform="translate(2.6 2.8)" />
      <path d={d} stroke="#fff" strokeDasharray="15 7 5 13" strokeOpacity="0.85" strokeWidth="2.3" transform="translate(-2.3 -2.6)" />
    </g>
  );
}

/** Two digits on strings, tied together where the flask's neck is (50% of the width, at the bottom). */
export function NumberBalloons({ className, digits }) {
  return (
    <svg className={className} viewBox="0 0 88 88">
      <path d="M22 58Q26 74 44 88M66 58Q62 74 44 88" fill="none" stroke="#ffe3a3" strokeOpacity="0.8" strokeWidth="1" />
      <DigitBalloon digit={digits[0]} x={1} />
      <DigitBalloon digit={digits[1]} x={45} />
    </svg>
  );
}

/** The colours the drawings share. */
export function NewYearDefs({ className }) {
  return (
    <svg className={className} height="0" width="0">
      <defs>
        <radialGradient id="ny-glow">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.25" stopColor="#ffe9c4" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffe9c4" stopOpacity="0" />
        </radialGradient>
        <linearGradient gradientUnits="userSpaceOnUse" id="ny-foil" x1="0" x2="42" y1="0" y2="60">
          <stop offset="0" stopColor="#fff0b8" />
          <stop offset="0.35" stopColor="#ffcb45" />
          <stop offset="0.7" stopColor="#eda31b" />
          <stop offset="1" stopColor="#ffd769" />
        </linearGradient>
        <linearGradient id="ny-fizz-gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffe9a6" />
          <stop offset="1" stopColor="#f2a51f" />
        </linearGradient>
        <linearGradient id="ny-fizz-rose" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ff9fb0" />
          <stop offset="1" stopColor="#d81e3f" />
        </linearGradient>
        <linearGradient id="ny-fizz-teal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a5f5ea" />
          <stop offset="1" stopColor="#18a999" />
        </linearGradient>
      </defs>
    </svg>
  );
}
