"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowRight, FiArrowUpRight, FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { ItemLink } from "./expoParts";
import styles from "./ExpoPosterViewer.module.css";

// The site's floating buttons step aside while this is open, as they do for
// the events page's own dialog. React hoists this into <head> once.
const FLOATS_HIDDEN_CSS = `body[data-event-lightbox] [data-floating-widget]{visibility:hidden!important}`;

const two = (number) => String(number).padStart(2, "0");

/**
 * The stall's posters, large: swipe or scroll sideways, or use the arrows,
 * the arrow keys or the small pictures. Beside each poster, its brands, each
 * opening that brand's products. A dialog: Esc, the cross or a click outside
 * the poster closes it, focus stays inside while it is open and goes back
 * where it was after.
 */
export default function ExpoPosterViewer({ posters, startAt = 0, title, onClose }) {
  const panelRef = useRef(null);
  const trackRef = useRef(null);
  const closeRef = useRef(null);
  const [index, setIndex] = useState(startAt);

  const show = (next, behavior) => {
    const track = trackRef.current;
    if (!track) return;
    const target = (next + posters.length) % posters.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Neighbours slide; a jump further along the row goes straight there.
    const near = Math.abs(target - index) === 1;
    track.scrollTo({ left: target * track.clientWidth, behavior: behavior ?? (near && !reduced ? "smooth" : "instant") });
    setIndex(target);
  };
  // The latest of each, for the listeners below, which are set once.
  const showRef = useRef(show);
  const closeNow = useRef(onClose);
  useEffect(() => {
    showRef.current = show;
    closeNow.current = onClose;
  });

  // Opens on the poster that was clicked, and stays on it when the window
  // changes size (turning a phone).
  const indexRef = useRef(startAt);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const observer = new ResizeObserver(() => track.scrollTo({ left: indexRef.current * track.clientWidth, behavior: "instant" }));
    observer.observe(track);
    track.scrollTo({ left: indexRef.current * track.clientWidth, behavior: "instant" });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const opener = document.activeElement;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    document.body.dataset.eventLightbox = "";
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeNow.current();
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        showRef.current(indexRef.current + (event.key === "ArrowRight" ? 1 : -1));
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      root.style.overflow = previousOverflow;
      delete document.body.dataset.eventLightbox;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track?.clientWidth) return;
    const next = Math.round(track.scrollLeft / track.clientWidth);
    if (next !== index) setIndex(next);
  };

  const poster = posters[index];

  return createPortal(
    <>
      <style href="event-lightbox-floats" precedence="default">
        {FLOATS_HIDDEN_CSS}
      </style>
      <div aria-label={title} aria-modal="true" className={styles.backdrop} ref={panelRef} role="dialog">
        <div className={styles.track} onScroll={onScroll} ref={trackRef}>
          {posters.map((item, position) => (
            // A click beside the poster closes the viewer; the cross and Esc
            // do the same from the keyboard.
            <div
              aria-hidden={position === index ? undefined : true}
              className={styles.slide}
              key={item.src}
              onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
              }}
            >
              <Image
                alt={item.alt}
                className={styles.poster}
                draggable={false}
                height={1800}
                loading={Math.abs(position - index) <= 1 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 55vh, 92vw"
                src={item.src}
                width={1080}
              />
            </div>
          ))}
        </div>

        <aside className={styles.side}>
          <p aria-live="polite" className={styles.counter}>
            Poster <strong>{two(index + 1)}</strong> of {posters.length}
          </p>
          <p className={styles.hint} id="expo-poster-brands">
            See their products
          </p>
          <ul aria-labelledby="expo-poster-brands" className={styles.brands}>
            {poster.brands.map((brand) => (
              <li key={brand.name}>
                <ItemLink className={styles.brand} item={brand} onClick={onClose}>
                  {brand.name}
                  {/^https?:/.test(brand.href) ? <FiArrowUpRight aria-hidden="true" className="size-4 shrink-0" /> : <FiArrowRight aria-hidden="true" className="size-4 shrink-0" />}
                </ItemLink>
              </li>
            ))}
          </ul>
          <div className={styles.steps}>
            <button aria-label="Previous poster" className={styles.step} onClick={() => show(index - 1)} type="button">
              <FiChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button aria-label="Next poster" className={styles.step} onClick={() => show(index + 1)} type="button">
              <FiChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <ol className={styles.thumbs}>
            {posters.map((item, position) => (
              <li key={item.src}>
                <button aria-current={position === index ? "true" : undefined} aria-label={`Poster ${position + 1}`} className={styles.thumb} onClick={() => show(position)} type="button">
                  <Image alt="" className="h-full w-full object-cover" height={90} sizes="54px" src={item.src} width={54} />
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <button aria-label="Close" className={styles.close} onClick={onClose} ref={closeRef} type="button">
          <FiX aria-hidden="true" className="size-5" />
        </button>
      </div>
    </>,
    document.body,
  );
}
