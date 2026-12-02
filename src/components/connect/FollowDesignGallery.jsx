"use client";

import { useEffect, useRef, useState } from "react";
import { FiExternalLink, FiRotateCcw } from "react-icons/fi";

const PHONE_W = 390;
const PHONE_H = 844;
const SCALE = 0.62;

/**
 * A phone screen that loads its design only once it is well in view, so the
 * opening animation always plays while someone is looking (frames lower down
 * would otherwise finish animating before they are scrolled to).
 */
function PhoneScreen({ src, title, run }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.45 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <div className="overflow-hidden rounded-[26px] bg-white" ref={ref} style={{ width: PHONE_W * SCALE, height: PHONE_H * SCALE }}>
      {inView ? (
        <iframe
          className="origin-top-left border-0"
          key={run}
          src={src}
          style={{ width: PHONE_W, height: PHONE_H, transform: `scale(${SCALE})` }}
          title={title}
        />
      ) : null}
    </div>
  );
}

const DESIGNS = [
  {
    href: "/follow-preview/spectrum",
    name: "Spectrum",
    note: "White light enters a glass prism and splits into the four channel colours; each beam lands on a channel.",
  },
  {
    href: "/follow-preview/panel",
    name: "Instrument panel",
    note: "The page is an Inkarp instrument: it powers on, runs a self-test on its LCD, lights each key, then waits for a press.",
  },
  {
    href: "/follow-preview/blueprint",
    name: "Blueprint",
    note: "A flask is drawn line by line on blueprint paper; callout lines run to the channels, labelled like parts.",
  },
  {
    href: "/follow-preview/liquid",
    name: "Liquid lab",
    note: "A pipette drops into the liquid, ripples spread and the channels rise as floating bubbles.",
  },
  {
    href: "/follow",
    name: "Current build",
    note: "The one-screen design at /follow (Classic theme), for comparison.",
    current: true,
  },
];

/** The design options for the diary QR page, side by side in phone frames. */
export default function FollowDesignGallery() {
  const [runs, setRuns] = useState(() => DESIGNS.map(() => 0));
  const replay = (index) => setRuns((list) => list.map((n, i) => (i === index ? n + 1 : n)));

  return (
    <main className="min-h-screen bg-[#eceef2] px-5 py-10 text-ink sm:px-8" data-scroll-skip>
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-red">Inkarp diary · QR page</p>
        <h1 className="mt-2 text-3xl text-ink sm:text-4xl">Design options</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">
          The page the QR code in the Inkarp diary opens: every Inkarp channel on one phone screen. Each design below runs as
          the real page at phone size; press Replay to see its opening animation again, or open it full screen on a phone.
        </p>
        <a
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red"
          href="/follow-preview/themes"
          rel="noopener noreferrer"
          target="_blank"
        >
          See the current design in 6 themes →
        </a>

        <ol className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-12">
          {DESIGNS.map((design, index) => (
            <li className="flex flex-col" key={design.href} style={{ width: PHONE_W * SCALE + 20 }}>
              <div className="mb-3 flex items-baseline gap-2">
                <span className="font-mono text-xs font-semibold text-red">
                  {design.current ? "Now" : String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="text-lg text-ink">{design.name}</h2>
              </div>

              <div
                className={`rounded-[34px] p-[10px] shadow-[0_24px_50px_rgba(15,23,42,0.22)] ${
                  design.current ? "bg-[#8a8f98]" : "bg-[#111317]"
                }`}
              >
                <PhoneScreen run={runs[index]} src={design.href} title={`${design.name} design`} />
              </div>

              <p className="mt-3 min-h-[60px] text-[13px] leading-5 text-ink-soft">{design.note}</p>
              <div className="mt-2 flex gap-2">
                <button
                  className="inline-flex flex-1 items-center justify-center gap-1.5 border border-line-light bg-white px-3 py-2 text-xs font-semibold text-ink transition hover:border-red hover:text-red"
                  onClick={() => replay(index)}
                  type="button"
                >
                  <FiRotateCcw aria-hidden="true" /> Replay
                </button>
                <a
                  className="inline-flex flex-1 items-center justify-center gap-1.5 border border-line-light bg-white px-3 py-2 text-xs font-semibold text-ink transition hover:border-red hover:text-red"
                  href={design.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <FiExternalLink aria-hidden="true" /> Full screen
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
