import Image from "next/image";
import { EMAIL, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "../channels";
import styles from "./FollowSpectrum.module.css";

const COLUMNS = SOCIAL_CHANNELS.length;

/**
 * Design 1 · Spectrum. One white beam enters a glass prism and splits into the
 * four channel colours; each beam lands on a channel. Dark, one screen.
 */
export default function FollowSpectrum() {
  return (
    <main className={styles.page} data-scroll-skip>
      <span aria-hidden="true" className={styles.stars} />

      <header className={styles.top}>
        <span className={styles.logo}>
          <Image alt="Inkarp" fill priority sizes="140px" src={LOGO} />
        </span>
        <span className={styles.since}>Since 1985</span>
      </header>

      <div className={styles.intro}>
        <p className={styles.kicker}>Inkarp channels</p>
        <h1 className={styles.title}>
          <span>One source.</span>
          <span className={styles.rainbow}>Every channel.</span>
        </h1>
      </div>

      <div className={styles.stage}>
        <svg aria-hidden="true" className={styles.rays} preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="spectrum-beam" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.35" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="1" />
            </linearGradient>
            {SOCIAL_CHANNELS.map(({ key, color, glow }) => (
              <linearGradient id={`spectrum-${key}`} key={key} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={glow ?? color} stopOpacity="0.95" />
                <stop offset="1" stopColor={glow ?? color} stopOpacity="0.15" />
              </linearGradient>
            ))}
          </defs>
          <polygon className={styles.beam} fill="url(#spectrum-beam)" points="0,17 46,29 46,31 0,19.4" />
          {SOCIAL_CHANNELS.map(({ key }, i) => {
            const x = ((i + 0.5) / COLUMNS) * 100;
            return (
              <polygon
                className={styles.ray}
                fill={`url(#spectrum-${key})`}
                key={key}
                points={`51,31 53,31 ${x + 4},100 ${x - 4},100`}
                style={{ "--i": i }}
              />
            );
          })}
        </svg>

        <span aria-hidden="true" className={styles.prism}>
          <svg viewBox="0 0 100 90">
            <defs>
              <linearGradient id="spectrum-glass" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#c9d6ff" stopOpacity="0.18" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <polygon fill="url(#spectrum-glass)" points="50,4 96,86 4,86" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" />
            <polyline fill="none" points="50,4 30,52" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          </svg>
        </span>

        <ul className={styles.channels} style={{ "--count": COLUMNS }}>
          {SOCIAL_CHANNELS.map(({ key, name, shortName, action, href, color, glow, gradient, Icon }, i) => (
            <li key={key} style={{ "--i": i, "--brand": glow ?? color }}>
              <a
                aria-label={`${action} Inkarp on ${name} (opens in a new tab)`}
                className={styles.channel}
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className={styles.orb} style={{ background: gradient ?? color }}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.name}>{shortName ?? name}</span>
                <span className={styles.action}>{action}</span>
              </a>
            </li>
          ))}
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
