import Image from "next/image";
import { EMAIL, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "../channels";
import styles from "./FollowLiquid.module.css";

// Where each bubble comes to rest inside the liquid (% of the liquid area).
const SPOTS_BY_COUNT = {
  4: [
    { x: 25, y: 6 },
    { x: 73, y: 0 },
    { x: 29, y: 56 },
    { x: 72, y: 50 },
  ],
  5: [
    { x: 22, y: 0 },
    { x: 78, y: 2 },
    { x: 50, y: 30 },
    { x: 22, y: 60 },
    { x: 78, y: 62 },
  ],
};
const SPOTS = SPOTS_BY_COUNT[SOCIAL_CHANNELS.length] ?? SPOTS_BY_COUNT[4];

/**
 * Design 4 · Liquid lab. A pipette lets a drop fall into the liquid; ripples
 * spread, and the four channels rise from the bottom as bubbles and float.
 * One screen.
 */
export default function FollowLiquid() {
  return (
    <main className={styles.page} data-scroll-skip>
      <header className={styles.top}>
        <span className={styles.logo}>
          <Image alt="Inkarp" fill priority sizes="130px" src={LOGO} />
        </span>
        <h1 className={styles.title}>
          Every channel,
          <br />
          <span>one drop away.</span>
        </h1>
        <p className={styles.lead}>Tap a bubble to follow Inkarp.</p>
      </header>

      <div aria-hidden="true" className={styles.pipette}>
        <svg viewBox="0 0 40 150">
          <defs>
            <linearGradient id="liquid-glass" x1="0" x2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="0.5" stopColor="#dfe8f1" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <rect fill="#be0010" height="34" rx="10" width="24" x="8" y="0" />
          <rect fill="#9a000d" height="6" rx="2" width="28" x="6" y="30" />
          <path d="M14 36 H26 V112 L21 146 H19 L14 112 Z" fill="url(#liquid-glass)" stroke="#9fb3c6" strokeWidth="1.2" />
          <path d="M16 70 H24 V112 L20.5 140 H19.5 L16 112 Z" fill="#1d6fa3" opacity="0.65" />
        </svg>
        <span className={styles.drop} />
      </div>

      <div className={styles.liquid}>
        <svg aria-hidden="true" className={styles.wave} preserveAspectRatio="none" viewBox="0 0 1200 60">
          <path className={styles.waveBack} d="M0 30 Q150 0 300 30 T600 30 T900 30 T1200 30 V60 H0 Z" />
          <path className={styles.waveFront} d="M0 34 Q150 10 300 34 T600 34 T900 34 T1200 34 V60 H0 Z" />
        </svg>
        <span aria-hidden="true" className={styles.ripple} />
        <span aria-hidden="true" className={`${styles.ripple} ${styles.ripple2}`} />

        <span aria-hidden="true" className={styles.fizz}>
          {Array.from({ length: 10 }, (_, k) => (
            <span
              key={k}
              style={{
                "--k": k,
                width: `${4 + ((k * 3) % 7)}px`,
                animationDuration: `${(4 + ((k * 0.7) % 3)).toFixed(1)}s`,
              }}
            />
          ))}
        </span>

        <ul className={styles.bubbles}>
          {SOCIAL_CHANNELS.map(({ key, name, action, href, color, Icon }, i) => {
            const spot = SPOTS[i] ?? { x: 50, y: 50 };
            return (
              <li key={key} style={{ "--i": i, "--brand": color, left: `${spot.x}%`, top: `${spot.y}%` }}>
                <a
                  aria-label={`${action} Inkarp on ${name} (opens in a new tab)`}
                  className={styles.bubble}
                  href={href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className={styles.sphere}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.name}>{name}</span>
                </a>
              </li>
            );
          })}
        </ul>

      </div>

      <footer className={styles.bottom}>
        <a
          aria-label={`${WHATSAPP.label} (opens WhatsApp)`}
          className={styles.whatsapp}
          href={WHATSAPP.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WHATSAPP.Icon aria-hidden="true" />
          {WHATSAPP.label}
        </a>
        <p className={styles.more}>
          <a href={WEBSITE.href} rel="noopener noreferrer" target="_blank">{WEBSITE.label}</a>
          <span aria-hidden="true">·</span>
          <a href={EMAIL.href}>{EMAIL.label}</a>
        </p>
      </footer>
    </main>
  );
}
