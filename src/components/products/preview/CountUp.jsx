"use client";

import { useEffect, useRef } from "react";

// A figure as the page gives it ("10–280 rpm", "4.5 L"), its numbers counting
// up from zero the first time it comes on screen. The server HTML and reduced
// motion show the figure as it is; only the digits change, never the words.
const NUMBER = /(\d+(?:\.\d+)?)/;

export default function CountUp({ value, duration = 1100, delay = 0, className = "" }) {
  const ref = useRef(null);
  const parts = String(value).split(NUMBER);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const digits = [...root.querySelectorAll("[data-to]")];
    if (!digits.length) return undefined;
    let frame = 0;
    let timer = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - t) ** 3;
        for (const digit of digits) {
          const to = Number(digit.dataset.to);
          const places = Number(digit.dataset.places);
          digit.textContent = (to * eased).toFixed(places);
        }
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      for (const digit of digits) digit.textContent = (0).toFixed(Number(digit.dataset.places));
      timer = window.setTimeout(() => (frame = requestAnimationFrame(tick)), delay);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [duration, delay]);

  return (
    <span className={className} ref={ref}>
      {parts.map((part, index) =>
        NUMBER.test(part) ? (
          <span className="tabular-nums" data-places={part.split(".")[1]?.length ?? 0} data-to={part} key={index}>
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </span>
  );
}
