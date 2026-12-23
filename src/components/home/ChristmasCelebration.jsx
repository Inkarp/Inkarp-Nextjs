import { ChristmasTree, Gift, Snowman } from "./ChristmasArt";
import styles from "./ChristmasCelebration.module.css";
import { DexterSanta } from "./DexterSanta";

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

// The flurry across the whole sky while the strip is stretched (StripCurtain):
// position (%), size (px), delay (s) and speed (s). A fixed scatter
// (mulberry32), rounded, so the server and the browser render the same styles.
const FLURRY = (() => {
  let seed = 1225;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 44 }, () => [
    Number((rand() * 100).toFixed(1)),
    Number((2 + rand() * 4).toFixed(1)),
    Number((-rand() * 10).toFixed(2)),
    Number((6 + rand() * 6).toFixed(2)),
  ]);
})();

/**
 * The homepage festival strip for Christmas: lights, snow, a tree, a snowman,
 * gifts and Dr. Dexter waving in his Santa hat beside the greeting. Stretched
 * full screen (StripCurtain) it becomes Dr. Dexter's greeting: he grows and
 * stands in the middle under "Dr. Dexter wishes you a Merry Christmas & a
 * Happy New Year".
 */
export default function ChristmasCelebration({ campaign }) {
  // The New Year after the campaign ends (Christmas 2026 → 2027).
  const endYear = Number(String(campaign.end ?? "").slice(0, 4));
  const newYear = endYear ? ` ${endYear + 1}` : "";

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
      <div aria-hidden="true" className={styles.flurry}>
        {FLURRY.map(([left, size, delay, duration], index) => (
          <i
            key={index}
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
          <p className={styles.eyebrow}>
            <span className={styles.byTeam}>Team Inkarp</span>
            <span className={styles.byDexter}>Dr. Dexter</span> wishes you a
          </p>
          <p className={styles.title}>{campaign.title}</p>
          <p className={styles.newYear}>&amp; a Happy New Year{newYear}</p>
          <p className={styles.message}>{campaign.message}</p>
          <p className={styles.cheer}>
            <span aria-hidden="true">❄</span> Season&rsquo;s Greetings &amp; a Happy New Year <span aria-hidden="true">❄</span>
          </p>
          <DexterSanta animated className={styles.dexter} hatClassName={styles.dexterHat} imageClassName={styles.dexterImage} priority />
          <span aria-hidden="true" className={styles.drift} />
        </div>

        <div aria-hidden="true" className={`${styles.scene} ${styles.right}`}>
          <Gift className={`${styles.gift} ${styles.small}`} color="#ffd166" ribbon="#c8102e" />
          <Snowman className={styles.snowman} />
          <ChristmasTree baubleClassName={styles.bauble} className={`${styles.tree} ${styles.far}`} starClassName={styles.star} />
        </div>
      </div>
      <div aria-hidden="true" className={styles.border} data-strip-border="" />
    </div>
  );
}
