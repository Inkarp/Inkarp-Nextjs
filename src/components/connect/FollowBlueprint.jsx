import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { EMAIL, HOME, HQ, LOGO, SOCIAL_CHANNELS, WEBSITE, WHATSAPP } from "./channels";
import styles from "./FollowBlueprint.module.css";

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
// Every callout runs level from the flask first, then angles to its label, so
// the website card (top left, above the flask) stays clear of the lines.
const LEADER_BEND_X = LABEL_X - 28;
const SITE_CARD_W = 150;
// The dimension line up the left side runs from y 78 to y 342; "Est. 1985"
// sits in its middle, where a drawing puts the dimension's value.
const DIM_MID_Y = 210;
const DIM_X = 12;

/**
 * The diary QR page (/follow), Blueprint design. A technical drawing of a lab
 * flask draws itself on blueprint paper; callout lines run from it to each
 * social channel, labelled like parts on a drawing. One screen.
 */
export default function FollowBlueprint() {
  return (
    <main className={styles.page} data-scroll-skip>
      <span aria-hidden="true" className={styles.frame} />

      <header className={styles.top}>
        <span className={styles.logo}>
          <Image alt="Inkarp" fill priority sizes="140px" src={LOGO} />
        </span>
      </header>

      <div className={styles.intro}>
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
            {SOCIAL_CHANNELS.map(({ key }, i) => {
              const [x, y] = FLASK_POINTS[i] ?? [140, 200];
              const ty = ((i + 0.5) / SOCIAL_CHANNELS.length) * 400;
              return (
                <g key={key} style={{ "--i": i }}>
                  <circle className={styles.node} cx={x} cy={y} r="3" />
                  <path
                    className={styles.leader}
                    d={`M${x} ${y} H${Math.max(x, LEADER_BEND_X)} L${LABEL_X - 10} ${ty} H${LABEL_X}`}
                    pathLength="1"
                  />
                </g>
              );
            })}
          </svg>

          <span className={styles.estChip} style={{ left: `${(DIM_X / 340) * 100}%`, top: `${(DIM_MID_Y / 400) * 100}%` }}>
            Est. 1985
          </span>

          <div
            className={styles.siteCard}
            style={{ width: `${(SITE_CARD_W / 340) * 100}%`, height: `${100 / SOCIAL_CHANNELS.length}%`, "--i": -1 }}
          >
            <Link
              aria-label={`${HOME.label} (Inkarp home page)`}
              className={styles.label}
              href={HOME.href}
              style={{ "--brand": HOME.color }}
            >
              <span className={styles.badge}>
                <HOME.Icon aria-hidden="true" />
              </span>
              <span className={styles.name}>{HOME.name}</span>
              <span aria-hidden="true" className={styles.go}>
                <FiArrowUpRight />
              </span>
            </Link>
          </div>

          <ul className={styles.labels} style={{ left: `${(LABEL_X / 340) * 100}%`, "--count": SOCIAL_CHANNELS.length }}>
            {SOCIAL_CHANNELS.map(({ key, name, href, color, fill, Icon }, i) => (
              <li key={key} style={{ "--i": i }}>
                <a
                  aria-label={`Inkarp on ${name} (opens in a new tab)`}
                  className={styles.label}
                  href={href}
                  rel="noopener noreferrer"
                  style={{ "--brand": color, ...(fill ? { "--brand-fill": fill } : {}) }}
                  target="_blank"
                >
                  <span className={styles.badge}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className={styles.name}>{name}</span>
                  <span aria-hidden="true" className={styles.go}>
                    <FiArrowUpRight />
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
            <dd>
              <a
                aria-label={`${HQ.label} head office on Google (opens in a new tab)`}
                href={HQ.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {HQ.label}
              </a>
            </dd>
          </div>
        </dl>
      </footer>
    </main>
  );
}
