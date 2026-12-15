"use client";

import { useRef, useState } from "react";

export default function HeiVapSpin() {
  const dialog = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  function openPreview() {
    dialog.current.showModal();
    setIsOpen(true);
  }

  return (
    <div id="product-360-view" className="mt-3 flex justify-end">
      <button
        type="button"
        aria-label="Open 360° product view"
        aria-haspopup="dialog"
        onClick={openPreview}
        className="rounded-full border border-line-light bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-red hover:text-red focus-visible:outline focus-visible:outline-2 focus-visible:outline-red"
      >
        360°
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="hei-vap-spin-title"
        onClose={() => setIsOpen(false)}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-line-light bg-white p-4 text-ink shadow-xl backdrop:bg-black/60 sm:p-5"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="hei-vap-spin-title" className="text-lg font-semibold">Hei-VAP Core · 360° View</h2>
          <form method="dialog">
            <button type="submit" className="rounded-full border border-line-light px-3 py-1.5 text-sm">Close</button>
          </form>
        </div>
        {isOpen && (
          // The animated AVIF is served directly so optimization cannot flatten its frames.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/images/productImages/heidolph/hei-vap-core-360.avif"
            alt="Animated rotation of the Hei-VAP Core rotary evaporator"
            className="mx-auto mt-4 h-auto max-h-[60vh] w-full object-contain"
            width={416}
            height={416}
          />
        )}
        <p className="mt-3 text-xs text-ink-soft">AI-generated animation. Product details may vary.</p>
      </dialog>
    </div>
  );
}
