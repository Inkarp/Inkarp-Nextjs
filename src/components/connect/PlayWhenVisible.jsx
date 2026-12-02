"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Holds its section's animations paused (data-gate without data-play) until
 * the section is mostly on screen, then plays them. Each time the section
 * comes back into view the content is re-mounted, so the opening plays again.
 */
export default function PlayWhenVisible({ children, className = "", id }) {
  const ref = useRef(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let visible = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          visible = true;
          setRun((n) => n + 1);
        } else if (!entry.isIntersecting) {
          visible = false;
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} data-gate="" data-play={run > 0 ? "" : undefined} id={id} ref={ref}>
      <div key={run}>{children}</div>
    </div>
  );
}
