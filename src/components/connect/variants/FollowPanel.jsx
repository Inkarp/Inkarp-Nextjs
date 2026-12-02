import Image from "next/image";
import { EMAIL, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "../channels";
import styles from "./FollowPanel.module.css";

const LCD_LINES = ["INKARP INSTRUMENTS  EST.1985", "SELF-TEST ........... OK", "> SELECT A CHANNEL"];

/**
 * Design 2 · Instrument panel. The page is an Inkarp lab instrument: it powers
 * on, runs a self-test on its LCD, lights each key in turn and waits for you
 * to press one. One screen.
 */
export default function FollowPanel() {
  return (
    <main className={styles.page} data-scroll-skip>
      <div className={styles.device}>
        <span aria-hidden="true" className={`${styles.screw} ${styles.tl}`} />
        <span aria-hidden="true" className={`${styles.screw} ${styles.tr}`} />
        <span aria-hidden="true" className={`${styles.screw} ${styles.bl}`} />
        <span aria-hidden="true" className={`${styles.screw} ${styles.br}`} />

        <header className={styles.plate}>
          <span className={styles.logo}>
            <Image alt="Inkarp" fill priority sizes="130px" src={LOGO} />
          </span>
          <span className={styles.status}>
            <span aria-hidden="true" className={styles.meter}>
              {[0, 1, 2, 3, 4].map((b) => (
                <span key={b} style={{ "--b": b }} />
              ))}
            </span>
            <span className={styles.power}>
              <span aria-hidden="true" className={styles.led} /> PWR
            </span>
          </span>
        </header>

        <div className={styles.lcd} role="presentation">
          {LCD_LINES.map((line, i) => (
            <p className={styles.lcdLine} key={line} style={{ "--n": line.length, "--l": i }}>
              {line}
            </p>
          ))}
          <span aria-hidden="true" className={styles.cursor} />
        </div>

        <h1 className={styles.srOnly}>Follow Inkarp on LinkedIn, YouTube, Instagram and Facebook</h1>

        <ul className={styles.keys}>
          {SOCIAL_CHANNELS.map(({ key, name, action, href, color, Icon }, i) => (
            <li key={key} style={{ "--i": i, "--brand": color }}>
              <a
                aria-label={`${action} Inkarp on ${name} (opens in a new tab)`}
                className={styles.key}
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span aria-hidden="true" className={styles.keyLed} />
                <span className={styles.keyIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.keyName}>{name}</span>
                <span className={styles.keyAction}>{action}</span>
              </a>
            </li>
          ))}
        </ul>

        <a
          aria-label={`${WHATSAPP.label} (opens WhatsApp)`}
          className={styles.whatsapp}
          href={WHATSAPP.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          <WHATSAPP.Icon aria-hidden="true" />
          <span>{WHATSAPP.label}</span>
        </a>

        <p className={styles.engraved}>
          <a href={WEBSITE.href} rel="noopener noreferrer" target="_blank">{WEBSITE.label}</a>
          <span aria-hidden="true">|</span>
          <a href={EMAIL.href}>{EMAIL.label}</a>
        </p>
      </div>
    </main>
  );
}
