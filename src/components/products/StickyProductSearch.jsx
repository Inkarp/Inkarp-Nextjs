"use client";

import { useEffect, useRef } from "react";
import styles from "./StickyProductSearch.module.css";

export default function StickyProductSearch({ children }) {
  const barRef = useRef(null);

  useEffect(() => {
    const bar = barRef.current;
    const observer = new ResizeObserver(() => {
      bar.style.setProperty("--bar-height", `${bar.offsetHeight}px`);
    });
    observer.observe(bar);

    // A finger moving over the products means the visitor is done with the
    // search box: let go of it, so the keyboard closes and the bar can leave.
    const release = (event) => {
      if (!bar.contains(event.target) && bar.contains(document.activeElement)) document.activeElement.blur();
    };
    document.addEventListener("touchmove", release, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("touchmove", release);
    };
  }, []);

  return (
    <div
      className={`${styles.bar} z-40 border-y border-line-light bg-white px-3 py-3 sm:px-6 sm:py-4 lg:px-8`}
      data-sticky-product-search
      ref={barRef}
    >
      <div className="mx-auto w-full max-w-[1440px]">{children}</div>
    </div>
  );
}
