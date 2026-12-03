import { ChristmasTree, Gift, Snowman } from "./ChristmasArt";
import styles from "./ChristmasCelebration.module.css";

// Coloured fairy lights hang in five scallops across the top. Each bulb sits on
// the wire's curve (y = 2 + 48·t·(1−t)); values are rounded so the server and
// the browser render identical styles.
const SCALLOPS = 5;
const BULB_COUNT = 40;
const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => {
  const x = (i + 0.5) / BULB_COUNT;
  const t = (x * SCALLOPS) % 1;
  return {
    left: `${(x * 100).toFixed(2)}%`,
    top: `${(2 + 48 * t * (1 - t) - 3).toFixed(2)}px`,
  };
});
const WIRE_PATH = Array.from({ length: SCALLOPS }, (_, k) => {
  const from = (k / SCALLOPS) * 100;
  const mid = from + 50 / SCALLOPS;
  const to = ((k + 1) / SCALLOPS) * 100;
  return `${k === 0 ? `M${from} 2` : ""} Q${mid} 26 ${to} 2`;
}).join(" ");

// Snow falling near the strip's side edges: position, size, delay and speed.
const FLAKES = [
  [2, 4, -2, 5.2], [5, 3, -4.6, 6.1], [8, 5, -1.1, 5.6], [11, 3, -3.8, 6.8],
  [88, 4, -2.4, 5.1], [91, 3, -4.1, 6.4], [94, 5, -1.9, 5.7], [97, 3, -3.9, 6.3],
];

/** The homepage festival strip for Christmas: lights, snow, a tree, a snowman and gifts. */
export default function ChristmasCelebration({ campaign }) {
  return (
    <div className={styles.banner}>
      <div aria-hidden="true" className={styles.snow}>
        {FLAKES.map(([left, size, delay, duration]) => (
          <i
            key={left}
            style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className={styles.lights}>
        <svg className={styles.wire} preserveAspectRatio="none" viewBox="0 0 100 28">
          <path d={WIRE_PATH} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        {BULBS.map((bulb, index) => (
          <span key={index} style={bulb} />
        ))}
      </div>
      <div aria-hidden="true" className={styles.ground} />

      <div className={styles.content}>
        <div aria-hidden="true" className={`${styles.scene} ${styles.left}`}>
          <ChristmasTree baubleClassName={styles.bauble} className={styles.tree} starClassName={styles.star} />
          <Gift className={styles.gift} />
          <Gift className={`${styles.gift} ${styles.small}`} color="#1f7a46" ribbon="#ffffff" />
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>Team Inkarp wishes you a</p>
          <p className={styles.title}>{campaign.title}</p>
          <p className={styles.message}>{campaign.message}</p>
          <p className={styles.cheer}>
            <span aria-hidden="true">❄</span> Season&rsquo;s Greetings &amp; a Happy New Year <span aria-hidden="true">❄</span>
          </p>
        </div>

        <div aria-hidden="true" className={`${styles.scene} ${styles.right}`}>
          <Gift className={`${styles.gift} ${styles.small}`} color="#ffd166" ribbon="#c8102e" />
          <Snowman className={styles.snowman} />
          <ChristmasTree baubleClassName={styles.bauble} className={`${styles.tree} ${styles.far}`} starClassName={styles.star} />
        </div>
      </div>
      <div aria-hidden="true" className={styles.border} />
    </div>
  );
}
