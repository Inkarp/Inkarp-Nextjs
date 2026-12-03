/**
 * Christmas drawings shared by the homepage festival strip and the side
 * stripes: a decorated tree, a snowman and a gift box. Plain SVG, decorative
 * only (callers wrap them in aria-hidden). `starClassName`/`baubleClassName`
 * let a design animate the tree's star and ornaments.
 */

const BAUBLES = [
  { cx: 25, cy: 27, fill: "#ff4d5e" },
  { cx: 39, cy: 40, fill: "#ffd166" },
  { cx: 23, cy: 48, fill: "#5ad1ff" },
  { cx: 44, cy: 57, fill: "#ff4d5e" },
  { cx: 31, cy: 61, fill: "#ffd166" },
  { cx: 16, cy: 63, fill: "#ff8fc7" },
  { cx: 36, cy: 22, fill: "#5ad1ff" },
];

export function ChristmasTree({ className, starClassName, baubleClassName }) {
  return (
    <svg className={className} viewBox="0 0 64 84">
      <rect fill="#7a4a24" height="11" rx="1.5" width="9" x="27.5" y="68" />
      <path d="M32 9 L17 33 H47 Z" fill="#2e9e55" />
      <path d="M32 21 L11 51 H53 Z" fill="#23864a" />
      <path d="M32 35 L5 70 H59 Z" fill="#1b6f3d" />
      {/* snow resting on each tier */}
      <path d="M17 33 Q24 30 32 33 Q40 30 47 33 L45 35 Q32 32 19 35 Z" fill="#f4f9ff" opacity="0.9" />
      <path d="M11 51 Q21 47 32 51 Q43 47 53 51 L50 53 Q32 49 14 53 Z" fill="#f4f9ff" opacity="0.9" />
      <path d="M5 70 Q18 65 32 70 Q46 65 59 70 L56 72 Q32 67 8 72 Z" fill="#f4f9ff" opacity="0.9" />
      {/* tinsel */}
      <g fill="none" stroke="#ffd166" strokeDasharray="1.6 2" strokeLinecap="round" strokeWidth="1.2">
        <path d="M20 28 Q32 34 44 27" />
        <path d="M14 45 Q32 53 50 44" />
        <path d="M9 63 Q32 72 55 61" />
      </g>
      {BAUBLES.map((bauble, index) => (
        <circle
          className={baubleClassName}
          cx={bauble.cx}
          cy={bauble.cy}
          fill={bauble.fill}
          key={index}
          r="2.4"
          style={{ "--n": index }}
        />
      ))}
      <path
        className={starClassName}
        d="M32 1.5 L34.1 6.3 L39.3 6.8 L35.4 10.2 L36.6 15.3 L32 12.6 L27.4 15.3 L28.6 10.2 L24.7 6.8 L29.9 6.3 Z"
        fill="#ffd166"
      />
    </svg>
  );
}

export function Snowman({ className }) {
  return (
    <svg className={className} viewBox="0 0 56 84">
      <g stroke="#7a4a24" strokeLinecap="round" strokeWidth="2">
        <path d="M13 55 L3 45 M7 49 L3 50" fill="none" />
        <path d="M43 55 L53 45 M49 49 L53 50" fill="none" />
      </g>
      <circle cx="28" cy="61" fill="#f8fbff" r="18" stroke="#cfe0f2" strokeWidth="1.2" />
      <circle cx="28" cy="31" fill="#f8fbff" r="12" stroke="#cfe0f2" strokeWidth="1.2" />
      <rect fill="#1d2433" height="3" rx="1" width="24" x="16" y="19" />
      <rect fill="#1d2433" height="15" rx="1.5" width="16" x="20" y="5" />
      <rect fill="#c8102e" height="3" width="16" x="20" y="16" />
      <circle cx="24" cy="29" fill="#1d2433" r="1.4" />
      <circle cx="32" cy="29" fill="#1d2433" r="1.4" />
      <path d="M28 32 L37 34 L28 35 Z" fill="#f28c28" />
      <path d="M17 40 Q28 45 39 40 L39 44 Q28 49 17 44 Z" fill="#c8102e" />
      <path d="M32 43 L35 56 L30.5 56 L29.5 44 Z" fill="#a50d26" />
      <circle cx="28" cy="55" fill="#1d2433" r="1.6" />
      <circle cx="28" cy="62" fill="#1d2433" r="1.6" />
      <circle cx="28" cy="69" fill="#1d2433" r="1.6" />
    </svg>
  );
}

export function Gift({ className, color = "#c8102e", ribbon = "#ffd166" }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <rect fill={color} height="14" rx="1" width="20" x="2" y="10" />
      <rect fill={color} height="5" rx="1" width="22" x="1" y="6" />
      <rect fill="#000" height="1" opacity="0.15" width="22" x="1" y="10" />
      <rect fill={ribbon} height="18" width="3" x="10.5" y="6" />
      <path d="M12 6 C9 1 4 2 6 5.5 C7 7 10 6.5 12 6 Z" fill={ribbon} />
      <path d="M12 6 C15 1 20 2 18 5.5 C17 7 14 6.5 12 6 Z" fill={ribbon} />
    </svg>
  );
}
