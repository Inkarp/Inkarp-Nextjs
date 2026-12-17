"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./core.module.css";

export function Spin() {
  const modal = useRef(null);
  const video = useRef(null);
  return (
    <>
      <button
        onClick={() => {
          modal.current.showModal();
          video.current.play();
        }}
      >
        ▷ &nbsp;360° view
      </button>
      <dialog
        ref={modal}
        aria-label="Product rotation"
        onClose={() => video.current.pause()}
      >
        <button onClick={() => modal.current.close()}>Close ×</button>
        <video
          ref={video}
          muted
          controls
          playsInline
          loop
          preload="none"
          aria-label="Rotating Hei-VAP Core"
          src="/assets/images/productImages/heidolph/hei-vap-core-360.mp4"
        />
      </dialog>
    </>
  );
}

const points = [
  [65, 56],
  [69, 72],
  [52, 45],
  [29, 22],
  [28, 61],
];
export function Tour({ steps, src }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    function sync() {
      const { top, height } = ref.current.getBoundingClientRect();
      const progress = -top / (height - window.innerHeight);
      setActive(
        Math.min(
          steps.length - 1,
          Math.max(0, Math.floor(progress * steps.length)),
        ),
      );
    }
    sync();
    window.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [steps.length]);
  return (
    <section id="cycle" ref={ref} className={s.tour}>
      <div>
        <div className={s.diagram}>
          <Image
            unoptimized
            width={800}
            height={800}
            src={src}
            alt="Hei-VAP Core evaporation cycle"
          />
          <i
            style={{
              left: points[active][0] + "%",
              top: points[active][1] + "%",
            }}
          />
        </div>
        <div>
          <small>Evaporation cycle / 0{active + 1} of 05</small>
          <div key={active} className={s.copy}>
            <h2>{steps[active].title}</h2>
            <p>{steps[active].description}</p>
          </div>
          <div className={s.controls}>
            {steps.map(({ title }, i) => (
              <button
                key={title}
                aria-label={title}
                aria-pressed={active === i}
                onClick={() => {
                  const el = ref.current;
                  window.scrollBy(
                    0,
                    el.getBoundingClientRect().top +
                      ((i + 0.5) / steps.length) *
                        (el.offsetHeight - window.innerHeight),
                  );
                }}
              >
                0{i + 1}
              </button>
            ))}
          </div>
          <a href="#features">Skip to features ↓</a>
        </div>
      </div>
    </section>
  );
}
