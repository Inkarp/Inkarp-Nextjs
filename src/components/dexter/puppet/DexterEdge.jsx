"use client";

import { DEXTER_PUPPET } from "@/data/dexter";
import styles from "./DexterEdge.module.css";
import DexterLauncher from "./DexterLauncher";
import { Flurry } from "./Festive";
import StillDexter from "./StillDexter";

// In design units (--u in the CSS). The canvas fills the bottom right corner of
// the screen, so the edges of the screen are what he hides behind.
const WIDTH = 200;
const HEIGHT = 210;
const SETTINGS = {
  src: DEXTER_PUPPET,
  width: WIDTH,
  height: HEIGHT,
  frame: { x: 0, y: 0, w: WIDTH, h: HEIGHT, radius: 0 },
  curtain: false,
  pose: "hidden",
  face: [0.78, 0.71],
};

// Where his head is, how big he is, and how far he tilts out from the edge.
const place = (x, y, size, rot, drop = 620) => ({ x: x / WIDTH, y: y / HEIGHT, size: size / HEIGHT, rot, drop });
const AWAY = place(256, 156, 140, -0.5);
const GLIMPSE = place(181, 149, 140, -0.32);
const LEAN = place(157, 148, 140, -0.45);
const NEAR = place(147, 145, 146, -0.55);
const BACK = place(172, 151, 140, -0.38);
const OUT = place(125, 103, 190, 0, 0);

const MOVES = {
  windUp: 190,
  hide: (stage, options) => stage.pose("stand", { ...AWAY, ...options }),
  glimpse: (stage) => stage.pose("stand", GLIMPSE),
  peek: (stage) => stage.pose("stand", { ...LEAN, rot: LEAN.rot + Math.random() * 0.12 - 0.06 }),
  near: (stage) => stage.pose("stand", NEAR),
  still: (stage) => stage.pose("stand", { ...LEAN, snap: true }),
  back: (stage) => stage.pose("stand", BACK),
  out: (stage) => stage.pose("stand", OUT),
};

// The corner of the screen's own rim, and where its festival bulbs hang.
const RIM = "M76 5a5 5 0 0 0-5-5h-3a5 5 0 0 0-5 5v51a9 9 0 0 1-9 9H6a6 6 0 0 0-6 6v11h76Z";
const BULBS = [[63, 11], [63, 23], [57, 63], [45, 65], [33, 65], [21, 65], [9, 65]];

function Rim({ festive }) {
  return (
    <svg aria-hidden="true" className={styles.rim} viewBox="0 0 76 82">
      <defs>
        <linearGradient id="dexter-rim" x2="1" y2="1">
          <stop stopColor="#3a3d46" />
          <stop offset=".75" stopColor="#0f1014" />
        </linearGradient>
      </defs>
      <path d={RIM} fill="url(#dexter-rim)" stroke="#6b6f7a" strokeWidth=".8" />
      {festive.snow ? (
        <g fill="#fff" stroke="#cfe0f2" strokeWidth=".5">
          <path d="M61 5.5C60 1 63-3 69.5-3 74-3 77-1 77 2v4c-2 2-3-1-5-1s-2 4-4.5 4S65 5 63.5 5.5 61.5 7 61 5.5Z" />
          <path d="M-1.5 70C-2 65 2 62 8 62.5c6-2 14-1 19 0 5-1.5 12-1 17 .5 3 0 5 1.5 4 3-3 1.5-5 .5-8 1-3 2.5-6 .5-9 0-4 0-5 3-8 3-3.5 0-4-2.5-8-2.5-3 0-4 4-7 4-3.5 0-6 1-9-1.5Z" />
        </g>
      ) : null}
      {festive.lights ? BULBS.map(([x, y], index) => {
        const color = festive.lights[index % festive.lights.length];
        return (
          <g className={index % 2 ? styles.twinkle : undefined} key={index}>
            <circle cx={x} cy={y} fill={color} opacity=".35" r="4.2" />
            <circle cx={x} cy={y} fill={color} r="2.2" />
            <circle cx={x - 0.7} cy={y - 0.8} fill="#fff" opacity=".85" r=".7" />
          </g>
        );
      }) : null}
    </svg>
  );
}

/**
 * The chat button as Dexter behind the edge of the screen: he leans out from the
 * right, holding on to the rim, and on click he lets go, slides out and greets
 * the visitor (DexterLauncher). The hand is his own, from his tablet picture. In
 * a festival there are lights on the rim, and snow at Christmas.
 */
export default function DexterEdge({ festive, ...props }) {
  return (
    <DexterLauncher {...props} buttonClass={styles.corner} className={styles.edge} festive={festive} moves={MOVES} settings={SETTINGS}>
      {({ hostRef, isOut, status }) => (
        <>
          {status === "still" ? (
            <span className={styles.still}><StillDexter className={styles.figure} hat={festive.hat} /></span>
          ) : null}
          <span className={styles.canvas} ref={hostRef} />
          <Rim festive={festive} />
          <span className={styles.hand} />
          {festive.snow && isOut ? <Flurry className={styles.flurry} /> : null}
          <span className={styles.label}>
            <span className={styles.dot} />
            Ask Dexter
          </span>
        </>
      )}
    </DexterLauncher>
  );
}
