import { WavingDexter } from "./DexterSanta";
import { Burst, Cylinder, Flask, NewYearDefs, NumberBalloons } from "./NewYearArt";
import styles from "./NewYearCelebration.module.css";

const GOLD = "#ffd166";
const ROSE = "#ff6b81";
const TEAL = "#5fe3d6";
const VIOLET = "#b9a2ff";

// Fireworks: where they burst (% across, % down), how big (1 = as in the CSS),
// colour, delay and speed (s). Negative delays: some are already up when the
// page opens. The middle is left to the words.
const FIREWORKS = [
  [5, 44, 1, GOLD, -1.6, 5.2],
  [14, 30, 0.8, ROSE, -3.9, 6.1],
  [21, 58, 0.62, TEAL, -0.4, 5.6],
  [79, 54, 0.66, VIOLET, -4.4, 5.9],
  [87, 30, 0.85, TEAL, -2.4, 5.4],
  [95, 48, 1, GOLD, -0.2, 6.2],
];
// More of them once the strip is stretched over the screen.
const MORE_FIREWORKS = [
  [31, 17, 0.7, VIOLET, -2.9, 6.6],
  [69, 15, 0.75, ROSE, -1.1, 6.3],
  [10, 14, 0.6, TEAL, -5, 6.9],
  [91, 12, 0.6, ROSE, -3.4, 7.1],
];

// Still stars, and a few that twinkle: % across, % down, size (px).
const STARS = [
  [3, 22, 2], [9, 68, 1.5], [17, 12, 1.5], [21, 40, 2], [28, 74, 1.5], [33, 20, 2], [38, 50, 1.5], [44, 10, 2],
  [51, 30, 1.5], [57, 14, 1.5], [62, 62, 2], [67, 26, 1.5], [73, 12, 2], [79, 70, 1.5], [84, 18, 1.5], [90, 60, 2], [96, 24, 1.5],
];

// Confetti for the stretched strip: % across, width (px), delay, speed (s) and
// colour. A fixed scatter (mulberry32), rounded, so the server and the browser
// render the same styles.
const CONFETTI = (() => {
  let seed = 2027;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 34 }, (_, i) => ({
    left: `${(rand() * 100).toFixed(1)}%`,
    width: `${(5 + rand() * 4).toFixed(1)}px`,
    animationDelay: `${(-rand() * 9).toFixed(2)}s`,
    animationDuration: `${(6 + rand() * 5).toFixed(2)}s`,
    background: [GOLD, "#fff3cf", ROSE, GOLD, TEAL][i % 5],
  }));
})();

function Fireworks({ className = "", list }) {
  return list.map(([x, y, size, color, delay, duration]) => (
    <span
      className={`${styles.firework} ${className}`}
      key={`${x}-${y}`}
      style={{ left: `${x}%`, top: `${y}%`, color, "--size": size, "--delay": `${delay}s`, "--speed": `${duration}s` }}
    >
      <i className={styles.rocket} />
      <Burst className={styles.burst} />
    </span>
  ));
}

/**
 * The homepage festival strip for the New Year: fireworks over a lab bench
 * with fizzing glassware, and Dr. Dexter waving beside the greeting. Stretched
 * full screen (StripCurtain) it becomes Dr. Dexter's greeting: he stands in
 * the middle behind the bench, and foil balloons, "20" and "27", rise from the
 * flasks on either side of him.
 */
export default function NewYearCelebration({ campaign }) {
  const { title, year } = campaign;
  // "Advance Happy New Year", the wish before the day, needs a smaller size.
  const isAdvance = title.startsWith("Advance");

  return (
    <div className={`${styles.banner} ${isAdvance ? styles.advance : ""}`} data-strip-hem="gold">
      <NewYearDefs className={styles.defs} />
      <div aria-hidden="true" className={styles.sky}>
        {STARS.map(([x, y, size], index) => (
          <i className={styles.dot} key={index} style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }} />
        ))}
        <Fireworks list={FIREWORKS} />
        <Fireworks className={styles.tall} list={MORE_FIREWORKS} />
      </div>

      <div className={styles.content}>
        <div aria-hidden="true" className={`${styles.scene} ${styles.left}`}>
          <Cylinder bubbleClassName={styles.bubble} className={styles.cylinder} />
          <span className={styles.vessel}>
            <NumberBalloons className={styles.balloons} digits={year.slice(0, 2)} />
            <Flask bubbleClassName={styles.bubble} className={styles.flask} sparkClassName={styles.spark} />
          </span>
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.byTeam}>Team Inkarp</span>
            <span className={styles.byDexter}>Dr. Dexter</span> wishes you {isAdvance ? "an" : "a"}
          </p>
          <p className={styles.title}>
            {title} <span className={styles.year}>{year}</span>
          </p>
          <p className={styles.message}>{campaign.message}</p>
          <WavingDexter animated className={styles.dexter} imageClassName={styles.dexterImage} priority />
        </div>

        <div aria-hidden="true" className={`${styles.scene} ${styles.right}`}>
          <span className={styles.vessel}>
            <NumberBalloons className={styles.balloons} digits={year.slice(2)} />
            <Flask bubbleClassName={styles.bubble} className={styles.flask} fill="rose" sparkClassName={styles.spark} />
          </span>
          <Cylinder bubbleClassName={styles.bubble} className={styles.cylinder} fill="gold" />
        </div>
      </div>
      <div aria-hidden="true" className={styles.bench} />
      <div aria-hidden="true" className={styles.confetti}>
        {CONFETTI.map((style, index) => (
          <i key={index} style={style} />
        ))}
      </div>
    </div>
  );
}
