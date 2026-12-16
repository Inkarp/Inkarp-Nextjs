"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createTurnRenderer } from "./turnRenderer";
import { loadTurnModel } from "./turnModels";

const YAWS = [0, 100, 220];
const SIZE = 240;

/**
 * Check sheet for the drawn turntable models: each product's photo beside
 * its model seen from the front, the side and the back, drawn one after
 * another on one hidden WebGL canvas and copied into small 2D canvases.
 */
export default function TurnModelSheet({ items }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let cancelled = false;
    const canvas = document.createElement("canvas");
    Object.assign(canvas.style, { position: "fixed", left: "-10000px", top: "0", width: `${SIZE}px`, height: `${SIZE}px` });
    document.body.appendChild(canvas);
    (async () => {
      for (const item of items) {
        if (cancelled) return;
        const row = root.querySelector(`[data-slug="${item.slug}"]`);
        try {
          const built = await loadTurnModel(item.slug);
          const renderer = built && createTurnRenderer(canvas, built.parts, built.bounds, built.shadow);
          if (!renderer) throw new Error("no renderer");
          YAWS.forEach((yaw, index) => {
            renderer.draw({ yaw: (yaw * Math.PI) / 180, elevation: (22 * Math.PI) / 180, frame: { x: 0.06, y: 0.06, w: 0.88, h: 0.88 } });
            const cell = row?.querySelectorAll("canvas")[index];
            const context = cell?.getContext("2d");
            if (context) {
              context.clearRect(0, 0, cell.width, cell.height);
              context.drawImage(canvas, 0, 0, cell.width, cell.height);
            }
          });
          renderer.dispose();
        } catch (error) {
          if (row) row.dataset.error = String(error?.message ?? error);
        }
        await new Promise((resolve) => requestAnimationFrame(resolve));
      }
      root.dataset.done = "";
    })();
    return () => {
      cancelled = true;
      canvas.remove();
    };
  }, [items]);

  return (
    <div className="grid gap-3" ref={rootRef}>
      {items.map((item, index) => (
        <div className="flex items-center gap-3 border border-line-light p-2" data-slug={item.slug} key={item.slug}>
          <div className="w-[150px] shrink-0 text-[11px] leading-tight text-ink">
            <span className="font-mono text-red">{String(index + 1).padStart(2, "0")}</span> {item.name}
          </div>
          <div className="relative size-[150px] shrink-0 bg-white">{item.image ? <Image alt="" className="object-contain" fill sizes="150px" src={item.image} /> : null}</div>
          {YAWS.map((yaw) => (
            <canvas className="size-[150px] shrink-0 bg-[#f4f4f2]" height={SIZE} key={yaw} width={SIZE} />
          ))}
        </div>
      ))}
    </div>
  );
}
