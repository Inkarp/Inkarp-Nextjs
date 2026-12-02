import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { EMAIL, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "./channels";
import { DEFAULT_FOLLOW_THEME, FOLLOW_THEMES } from "./themes";
import styles from "./ConnectOneScreen.module.css";

/**
 * The /follow page (opened by the QR code in the Inkarp diary): everything on
 * one screen, no scrolling. Logo, a line, the channel tiles, WhatsApp, and the
 * website and email. The contact block pops up first, then the rest rises into
 * place; the channel icons keep moving gently afterwards.
 *
 * `theme` picks colours, card shape and icon motion (themes.js); `as` and
 * `label` let the themes preview page render it as one of several sections.
 */
export default function ConnectOneScreen({ theme = DEFAULT_FOLLOW_THEME, as: Tag = "main", label }) {
  const preset = FOLLOW_THEMES.find((item) => item.key === theme) ?? FOLLOW_THEMES[0];
  const className = [styles.page, styles[preset.key], preset.shape === "pill" ? styles.pill : ""].filter(Boolean).join(" ");

  return (
    <Tag className={className} data-motion={preset.motion} data-scroll-skip>
      <div aria-hidden="true" className={styles.backdrop}>
        <span className={styles.blobRed} />
        <span className={styles.blobBlue} />
        <span className={styles.grid} />
      </div>

      {label ? <span className={styles.themeLabel}>{label}</span> : null}

      <div className={styles.column}>
        <header className={styles.top}>
          <span className={styles.logo}>
            <Image alt="Inkarp" fill priority sizes="170px" src={LOGO} />
          </span>
          <span className={styles.since}>Since 1985</span>
        </header>

        <div className={styles.intro}>
          {Tag === "main" ? (
            <h1 className={styles.title}>Stay connected with Inkarp</h1>
          ) : (
            <h2 className={styles.title}>Stay connected with Inkarp</h2>
          )}
          <p className={styles.lead}>Pick a channel and follow along.</p>
        </div>

        <ul className={styles.tiles}>
          {SOCIAL_CHANNELS.map(({ key, name, action, href, handle, color, glow, gradient, Icon }, i) => (
            <li className={styles.tileItem} key={key} style={{ "--i": i, "--brand": color, "--brand-light": glow ?? color }}>
              <a
                aria-label={`${action} Inkarp on ${name} (opens in a new tab)`}
                className={styles.tile}
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className={styles.tileBar} style={gradient ? { background: gradient } : undefined} />
                <span aria-hidden="true" className={styles.watermark}>
                  <Icon />
                </span>
                <span className={styles.icon} style={{ background: gradient ?? color }}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.tileText}>
                  <span className={styles.name}>{name}</span>
                  <span className={styles.handle}>{handle}</span>
                </span>
                <span className={styles.action}>
                  {action}
                  <FiArrowUpRight aria-hidden="true" />
                </span>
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
          <span className={styles.whatsappIcon}>
            <WHATSAPP.Icon aria-hidden="true" />
          </span>
          {WHATSAPP.label}
        </a>

        <nav aria-label="More ways to reach Inkarp" className={styles.more}>
          <a href={WEBSITE.href} rel="noopener noreferrer" target="_blank">
            <WEBSITE.Icon aria-hidden="true" /> {WEBSITE.label}
          </a>
          <span aria-hidden="true" className={styles.dot} />
          <a href={EMAIL.href}>
            <EMAIL.Icon aria-hidden="true" /> {EMAIL.label}
          </a>
        </nav>
      </div>
    </Tag>
  );
}
