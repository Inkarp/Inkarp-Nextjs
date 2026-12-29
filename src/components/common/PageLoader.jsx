import styles from "./PageLoader.module.css";

// The favicon's own shape (public/favicon.png), measured from it: the space
// between two overlapping ellipses. Drawn here, so it needs no download.
const RING =
  "M626.5 64.4A411.3 137.5 -48.1 1 0 77.1 676.5A411.3 137.5 -48.1 1 0 626.5 64.4ZM641.8 43.8A408.8 114 -48.8 1 0 102.9 658.5A408.8 114 -48.8 1 0 641.8 43.8Z";

/** The ring; drawn twice, because it passes behind the tube and in front of it. */
function Ring({ front = false }) {
  return (
    <span className={front ? `${styles.orbit} ${styles.front}` : styles.orbit}>
      <svg className={styles.ring} viewBox="0 0 724 726">
        <path d={RING} fillRule="evenodd" />
      </svg>
      <span className={styles.window}>
        <span className={styles.track}>
          <span className={styles.light} />
        </span>
      </span>
    </span>
  );
}

/**
 * The loading screen of every page: a test tube filling up while a light runs
 * round the favicon's ring about it, over the page until the page is ready. It
 * is in the page's own HTML, so it is the first thing on screen;
 * pageLoaderScript.js decides when it comes and goes. Everything that moves is a
 * CSS transform or opacity, which keeps it smooth while the page behind it is
 * busy starting up.
 */
export default function PageLoader() {
  return (
    <div aria-label="Loading" className={styles.loader} data-page-loader="" role="status">
      <div aria-hidden="true" className={styles.mark}>
        <Ring />
        <span className={styles.inside}>
          <span className={styles.level}>
            <span className={styles.wave} />
          </span>
          <span className={styles.full} />
        </span>
        <svg className={styles.glass} viewBox="0 0 160 160">
          <path d="M61 33H99M65 33V114A15 15 0 0 0 95 114V33" />
          <path className={styles.glint} d="M88 46V98" />
        </svg>
        <Ring front />
      </div>
      <p aria-hidden="true" className={styles.text}>
        Loading
        <span className={styles.dots}>
          <i>.</i>
          <i>.</i>
          <i>.</i>
        </span>
      </p>
    </div>
  );
}
