// Reichert SPR systems, drawn from the product photos: the 2SPR (white
// instrument with its dark window, the sloping fluidics deck and syringe
// pump in front), the 3SPR (three modules side by side, tinted windows),
// and the 4SPR (large housing under a tinted top enclosure, side module).
// The blue swoosh on the 4SPR is brand graphics, so it is left off, as are
// reagent bottles. No lettering, logos or readings.

import { cabinet, painter, wedge } from "./archetypes";
import { box, collector, describe, disc, frontPatch, MATERIALS } from "./kit";

const WHITE = "#f1f2f4";
const TINT = { ...MATERIALS.glass, color: [0.12, 0.18, 0.28], alpha: 0.7 };

function module(put, x, z, { w, d, h, window = "dark", winY = [0.5, 0.92] }) {
  const c = cabinet(put, { w, d, h, at: [x, z], body: WHITE, radius: 0.012, plinth: { colour: "#d9dcdf", h: 0.03 } });
  const wy = winY.map((f) => h * f);
  if (window === "tint") put(TINT, (m) => box(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], wy, [c.front - 0.002, c.front + 0.01], 0.01));
  else put("#23272c", (m) => frontPatch(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], wy, c.front + 0.0015));
  return c;
}

function spr2(put) {
  module(put, -0.24, -0.08, { w: 0.34, d: 0.46, h: 0.42 });
  const b = wedge(put, { x: 0.18, z: 0, w: 0.46, d: 0.34, back: 0.12, front: 0.05, crease: 0.3, colour: WHITE, radius: 0.04, screen: false, foot: "#2a2c2f", footH: 0.01 });
  put("#2a2c2f", (m) => b.patch(m, [0.0, 0.2], [0.0, 0.12], 0.012));
  put(WHITE, (m) => box(m, [0.04, 0.2], [0.13, 0.32], [-0.16, -0.08], 0.01));
  put("#2a2c2f", (m) => box(m, [0.07, 0.17], [0.16, 0.3], [-0.08, -0.06], 0.006));
  put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => disc(m, 0.12, -0.05, 0.012, 0.16, 0.3, 12));
  put(WHITE, (m) => box(m, [0.24, 0.36], [0.13, 0.22], [-0.16, -0.08], 0.01));
}

function spr3(put) {
  module(put, -0.42, 0, { w: 0.26, d: 0.5, h: 0.46, window: "tint", winY: [0.45, 0.95] });
  module(put, -0.06, 0, { w: 0.42, d: 0.5, h: 0.5, winY: [0.45, 0.88] });
  put("#d9dcdf", (m) => frontPatch(m, [-0.25, 0.13], [0.06, 0.18], 0.2515));
  module(put, 0.32, 0, { w: 0.3, d: 0.5, h: 0.46, window: "tint", winY: [0.45, 0.95] });
}

function spr4(put) {
  const c = module(put, -0.12, 0, { w: 0.72, d: 0.6, h: 0.34, winY: [0.1, 0.12] });
  put(TINT, (m) => box(m, [-0.32, 0.1], [c.top, c.top + 0.26], [-0.22, 0.24], 0.03));
  put(WHITE, (m) => box(m, [-0.46, 0.22], [c.top, c.top + 0.02], [-0.28, 0.28], 0.012));
  module(put, 0.42, 0.0, { w: 0.3, d: 0.5, h: 0.5, winY: [0.5, 0.88] });
  put(TINT, (m) => box(m, [0.57, 0.62], [0.2, 0.48], [-0.2, 0.2], 0.01));
}

const BUILDERS = { spr2, spr3, spr4 };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.spr2)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
