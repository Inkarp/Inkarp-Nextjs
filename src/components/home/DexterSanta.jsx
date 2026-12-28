"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { useDexterLife, useDexterStage } from "@/components/dexter/puppet/useDexterStage";
import { DEXTER_PUPPET } from "@/data/dexter";
import live from "./DexterSanta.module.css";

export const DEXTER_SANTA_BUST = "/assets/dexter/santa/dexter-hello-bust.webp";

/**
 * Dexter's Santa hat, drawn over the waving bust picture (same 1254 × 1254
 * space). A stand-in until there is a real "Dexter as Santa" render. Each copy
 * gets its own gradient/filter ids, so several on one page never clash.
 */
export function SantaHat({ className, ref: hatRef }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ref = (name) => `santa-${name}-${id}`;

  return (
    <svg aria-hidden="true" className={className} ref={hatRef} viewBox="0 0 1254 1254">
      <defs>
        <linearGradient id={ref("velvet")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f04256" />
          <stop offset="0.5" stopColor="#cc1230" />
          <stop offset="1" stopColor="#8a0a1e" />
        </linearGradient>
        <linearGradient id={ref("fur")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#f1f5fa" />
          <stop offset="1" stopColor="#c9d5e4" />
        </linearGradient>
        <radialGradient cx="0.38" cy="0.32" id={ref("pom")} r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#eef3f9" />
          <stop offset="1" stopColor="#c3d0e0" />
        </radialGradient>
        <filter height="160%" id={ref("fluff")} width="130%" x="-15%" y="-30%">
          <feTurbulence baseFrequency="0.09" numOctaves="2" seed="4" type="fractalNoise" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
        <filter height="200%" id={ref("soft")} width="140%" x="-20%" y="-50%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g transform="translate(-204 0) scale(1.87)">
        <g transform="rotate(-5 478 112)">
          <ellipse cx="478" cy="138" fill="#3b1d10" filter={`url(#${ref("soft")})`} opacity="0.35" rx="132" ry="14" />
          <path
            d="M350 116 C352 38 418 -26 506 -30 C590 -33 652 14 676 86 C682 104 668 112 654 104 C640 74 618 52 596 56 C588 74 598 96 606 116 Z"
            fill={`url(#${ref("velvet")})`}
          />
          <path d="M596 56 C618 52 640 74 654 104 C640 92 622 80 604 82 Z" fill="#6e0717" opacity="0.6" />
          <path d="M392 72 C420 12 470 -10 522 -14 C470 2 432 30 410 86 Z" fill="#ffffff" opacity="0.2" />
          <path d="M356 112 C380 96 560 92 604 110 L606 116 L350 116 Z" fill="#6e0717" opacity="0.35" />
          <g filter={`url(#${ref("fluff")})`}>
            <rect fill={`url(#${ref("fur")})`} height="44" rx="22" width="296" x="328" y="94" />
            <circle cx="668" cy="110" fill={`url(#${ref("pom")})`} r="29" />
          </g>
          <path d="M346 108 C420 98 540 96 606 106" fill="none" opacity="0.7" stroke="#ffffff" strokeLinecap="round" strokeWidth="6" />
        </g>
      </g>
    </svg>
  );
}

// The picture fills the frame; the space around it is for his waving hand
// (keep in step with .canvas in DexterSanta.module.css).
const SETTINGS = {
  src: DEXTER_PUPPET, // the same file as the still picture, so nothing extra to load
  width: 620,
  height: 530,
  frame: { x: 95, y: 30, w: 500, h: 500, radius: 0 },
  curtain: false,
  pose: "picture",
  eager: true,
  follow: true, // the hat
  face: [0.61, 0.36],
};
// Shown wider than this he is the full-screen greeting, not the little one in the strip.
const GREETING_PX = 170;

/**
 * Brings the still picture to life (the same pixels, see dexter/puppet): he
 * waves and says the greeting whenever he is shown big, and in the small strip
 * he blinks, looks at the pointer and waves now and then. The hat follows his head.
 */
function MovingDexter({ hatRef, onMoving }) {
  const hostRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [calm] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const { stageRef, status } = useDexterStage(hostRef, SETTINGS);
  const moving = status === "ready" && !calm;

  useDexterLife(stageRef, hostRef, SETTINGS, moving && inView);

  useEffect(() => {
    const host = hostRef.current;
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    seen.observe(host);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    if (!moving || !stage) return undefined;

    stage.onHead = (roll, turnX, turnY) => {
      // The hat sits where the head's own turn is about a quarter of its full size.
      const shift = (value) => `${((value * 0.26 * 100) / 1254).toFixed(3)}%`;
      hatRef.current?.style.setProperty("transform", `rotate(${roll.toFixed(4)}rad) translate(${shift(turnX)}, ${shift(turnY)})`);
    };

    // A canvas scaled down a lot looks rough, so its pixels follow the size he
    // is shown at, in a few steps rather than on every frame.
    let steps = 0;
    let big = false;
    let sharp = 0;
    const measure = () => {
      const shown = host.clientWidth;
      if (!shown) return;
      const wanted = (shown * Math.min(window.devicePixelRatio || 1, 3)) / SETTINGS.width;
      const step = Math.ceil(Math.log2(Math.max(wanted, 0.05)) * 2);
      if (step !== steps || !sharp) {
        steps = step;
        sharp = Math.min(3, 2 ** (step / 2));
        stage.ratio(sharp);
      }
      const nowBig = shown > GREETING_PX;
      if (nowBig && !big) {
        stage.look(0, 0);
        stage.brow(1);
        stage.wave(3.4);
        stage.talk(2.8);
      } else if (!nowBig && big) {
        stage.brow(0);
      }
      big = nowBig;
    };
    // The still picture stays under him for a moment, so the swap never shows.
    const size = new ResizeObserver(measure);
    const swap = window.setTimeout(() => {
      onMoving(true);
      size.observe(host);
    }, 120);
    return () => {
      window.clearTimeout(swap);
      size.disconnect();
      stage.onHead = null;
    };
  }, [hatRef, moving, onMoving, stageRef]);

  // In the strip: a small wave now and then.
  useEffect(() => {
    if (!moving || !inView) return undefined;
    const timer = window.setInterval(() => {
      stageRef.current?.wave(1.6);
      stageRef.current?.talk(0.9);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [inView, moving, stageRef]);

  return <div aria-hidden="true" className={live.canvas} data-moving={moving ? "" : undefined} ref={hostRef} />;
}

/**
 * Waving Dexter, with an optional `hat` drawn over him. `imageClassName`/
 * `hatClassName` style the two layers; the wrapper should be `position:
 * relative`. With `animated` the still picture is swapped for the moving one as
 * soon as it can be drawn; both use the lighter 640px copy.
 */
export function WavingDexter({ className, imageClassName, hat: Hat, hatClassName, animated = false, priority = false }) {
  const hatRef = useRef(null);
  const [moving, setMoving] = useState(false);

  return (
    <div className={className} data-dexter-wish={animated ? "" : undefined}>
      {/* Served as-is: it is shown large, and zoomed in SantaHeroScene. */}
      <Image
        alt=""
        className={`${imageClassName ?? ""} ${moving ? live.swapped : ""}`}
        height={1254}
        priority={priority}
        src={animated ? DEXTER_PUPPET : DEXTER_SANTA_BUST}
        unoptimized
        width={1254}
      />
      {animated ? <MovingDexter hatRef={hatRef} onMoving={setMoving} /> : null}
      {Hat ? <Hat className={`${hatClassName ?? ""} ${live.hat}`} ref={hatRef} /> : null}
    </div>
  );
}

/** Waving Dexter in his Santa hat. */
export function DexterSanta(props) {
  return <WavingDexter hat={SantaHat} {...props} />;
}
