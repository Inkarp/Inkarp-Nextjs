import Image from "next/image";
import { EMAIL, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "../channels";
import styles from "./FollowBlueprint.module.css";

const LETTERS = ["A", "B", "C", "D", "E"];
// The drawing is a fixed 340 x 400 box, so the flask, the callout lines and the
// labels always line up. Where each callout leaves the flask (x, y):
const FLASK_POINTS_BY_COUNT = {
  4: [
    [124, 78],
    [118, 150],
    [142, 250],
    [160, 336],
  ],
  5: [
    [124, 78],
    [118, 125],
    [127, 200],
    [151, 280],
    [160, 336],
  ],
};
const FLASK_POINTS = FLASK_POINTS_BY_COUNT[SOCIAL_CHANNELS.length] ?? FLASK_POINTS_BY_COUNT[4];
const LABEL_X = 186;

/**
 * Design 3 · Blueprint. A technical drawing of a lab flask draws itself on
 * blueprint paper; callout lines run from it to the four channels, each
 * labelled like a part on a drawing. One screen.
 */
export default function FollowBlueprint() {
  return (
    <main className={styles.page} data-scroll-skip>
      <span aria-hidden="true" className={styles.frame} />

      <header className={styles.top}>
        <span className={styles.logo}>
          <Image alt="Inkarp" fill priority sizes="130px" src={LOGO} />
        </span>
        <span className={styles.sheet}>Sheet 01 / 01</span>
      </header>

      <div className={styles.intro}>
        <p className={styles.kicker}>Drawing · Inkarp channels</p>
        <h1 className={styles.title}>Engineered to connect.</h1>
      </div>

      <div className={styles.drawingWrap}>
        <div className={styles.drawing}>
          <svg aria-hidden="true" className={styles.art} viewBox="0 0 340 400">
            <g transform="translate(22 60)">
              <path
                className={styles.draw}
                d="M58 18 H102 M64 18 V112 L18 262 Q14 280 32 282 H128 Q146 280 142 262 L96 112 V18"
                pathLength="1"
              />
              <path className={`${styles.draw} ${styles.liquid}`} d="M40 200 H120" pathLength="1" />
              <path
                className={`${styles.draw} ${styles.hatch}`}
                d="M34 222 L52 204 M44 240 L80 204 M50 262 L108 204 M74 270 L126 218 M104 270 L136 238"
                pathLength="1"
              />
              <circle className={styles.bubble} cx="70" cy="244" r="4" />
              <circle className={styles.bubble} cx="96" cy="232" r="3" style={{ animationDelay: "2.6s" }} />
            </g>
            {/* dimension line up the left side */}
            <path className={`${styles.draw} ${styles.dim}`} d="M12 78 V342 M6 78 H18 M6 342 H18" pathLength="1" />
            <text className={styles.dimText} transform="rotate(-90 26 210)" x="26" y="210">EST. 1985</text>
            {SOCIAL_CHANNELS.map(({ key }, i) => {
              const [x, y] = FLASK_POINTS[i] ?? [140, 200];
              const ty = ((i + 0.5) / SOCIAL_CHANNELS.length) * 400;
              return (
                <g key={key} style={{ "--i": i }}>
                  <circle className={styles.node} cx={x} cy={y} r="3" />
                  <path className={styles.leader} d={`M${x} ${y} L${LABEL_X - 10} ${ty} H${LABEL_X}`} pathLength="1" />
                </g>
              );
            })}
          </svg>

          <ul className={styles.labels} style={{ left: `${(LABEL_X / 340) * 100}%`, "--count": SOCIAL_CHANNELS.length }}>
            {SOCIAL_CHANNELS.map(({ key, name, alias, action, href, handle, Icon }, i) => (
              <li key={key} style={{ "--i": i }}>
                <a
                  aria-label={`${action} Inkarp on ${name} (opens in a new tab)`}
                  className={styles.label}
                  href={href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span className={styles.letter}>{LETTERS[i]}</span>
                  <span className={styles.labelText}>
                    <span className={styles.labelName}>
                      <Icon aria-hidden="true" /> {alias ?? name}
                    </span>
                    <span className={styles.labelHandle}>{handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className={styles.titleBlock}>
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
        <dl className={styles.cells}>
          <div>
            <dt>Web</dt>
            <dd><a href={WEBSITE.href} rel="noopener noreferrer" target="_blank">{WEBSITE.label}</a></dd>
          </div>
          <div>
            <dt>Mail</dt>
            <dd><a href={EMAIL.href}>{EMAIL.label}</a></dd>
          </div>
          <div>
            <dt>HQ</dt>
            <dd>Hyderabad</dd>
          </div>
        </dl>
      </footer>
    </main>
  );
}
