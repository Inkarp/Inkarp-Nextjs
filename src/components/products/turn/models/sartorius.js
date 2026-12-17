// Sartorius Arium lab water systems, drawn from the product photos: the
// white cabinet with its dark front column and display unit (Advance EDI and
// RO), the same with the dispenser arm and filter bell (Comfort I and II,
// Pro), the narrow Mini Plus with its dispensing niche, and the Smart
// Station display unit with its hose and hand dispenser. No lettering,
// logos or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo } from "./kit";

const WHITE = "#f1f2f3";
const DARK = "#3d434a";
const PANEL = "#2b3035";
const YELLOW = "#e0c400";
const FILTER = { ...MATERIALS.glass, color: [0.95, 0.96, 0.97], alpha: 0.55 };

/** The display unit: dark housing, screen, four keys and the yellow line beneath. */
function display(put, [x0, x1], [y0, y1], z) {
  put(PANEL, (m) => box(m, [x0, x1], [y0, y1], [z - 0.02, z + 0.018], 0.008));
  put("glossBlack", (m) => frontPatch(m, [x0 + 0.012, x1 - 0.012], [y0 + (y1 - y0) * 0.45, y1 - 0.012], z + 0.0195));
  range(x0 + 0.02, x1 - 0.02, 4).forEach((x) => put("#c9ced2", (m) => lathe(m, [[0.007, 0], [0.007, 0.003], [0, 0.004]], { segments: 14, place: along([x, y0 + (y1 - y0) * 0.25, z + 0.018], [0, 0, 1]) })));
  put(YELLOW, (m) => box(m, [x0, x1], [y0 - 0.006, y0], [z - 0.02, z + 0.018], 0.002));
}

/** A dispenser head on a stem: grey tap, white collar and the clear filter bell. */
function dispenser(put, x, z, y) {
  put("#d5d9dc", (m) => disc(m, x, z, 0.011, y - 0.07, y, 16));
  put(WHITE, (m) => lathe(m, [[0, y - 0.085], [0.02, y - 0.085], [0.02, y - 0.07], [0, y - 0.07]], { segments: 20, place: moveTo(x, 0, z) }));
  put("#c9ced2", (m) => box(m, [x - 0.03, x + 0.03], [y - 0.06, y - 0.045], [z - 0.008, z + 0.008], 0.005));
  put(FILTER, (m) => lathe(m, [[0.006, y - 0.085], [0.03, y - 0.1], [0.036, y - 0.15], [0.03, y - 0.17], [0.01, y - 0.175], [0.005, y - 0.19]], { segments: 24, place: moveTo(x, 0, z) }));
}

function arium(put, { arm = false, strip = false }) {
  const c = cabinet(put, { w: 0.38, d: 0.48, h: 0.6, body: WHITE, radius: 0.045 });
  put(DARK, (m) => frontPatch(m, [0.06, 0.175], [0.012, 0.5], c.front + 0.0015));
  put("#22272b", (m) => frontPatch(m, [0.07, 0.165], [0.03, 0.05], c.front + 0.002));
  display(put, [0.055, 0.178], [0.495, 0.585], c.front);
  if (strip) put("#c9ced2", (m) => frontPatch(m, [0.172, 0.178], [0.5, 0.58], c.front + 0.02));
  if (arm) {
    put(WHITE, (m) => box(m, [0.135, 0.205], [0.52, 0.58], [c.front - 0.02, c.front + 0.13], 0.025));
    dispenser(put, 0.17, c.front + 0.1, 0.52);
  }
}

function miniPlus(put) {
  const c = cabinet(put, { w: 0.3, d: 0.46, h: 0.56, body: WHITE, radius: 0.06 });
  put("#3b4045", (m) => box(m, [-0.13, 0.13], [0.56, 0.575], [-0.2, 0.16], 0.04));
  put("#22272b", (m) => frontPatch(m, [-0.06, 0.09], [0.08, 0.4], c.front + 0.0015));
  put({ ...MATERIALS.glass, alpha: 0.28 }, (m) => frontPatch(m, [-0.065, 0.095], [0.075, 0.405], c.front + 0.01));
  dispenser(put, 0.015, c.front - 0.05, 0.37);
  put("#d5d9dc", (m) => box(m, [-0.05, 0.08], [0.08, 0.09], [c.front - 0.12, c.front - 0.005], 0.004));
  put(WHITE, (m) => box(m, [-0.11, 0.13], [0.42, 0.535], [c.front - 0.03, c.front + 0.02], 0.012));
  put("glossBlack", (m) => frontPatch(m, [-0.04, 0.11], [0.45, 0.525], c.front + 0.0215));
  put(YELLOW, (m) => frontPatch(m, [-0.1, 0.12], [0.425, 0.435], c.front + 0.0215));
  put("#d5d9dc", (m) => [-0.151, 0.149].forEach((x) => box(m, [x, x + 0.002], [0.22, 0.32], [-0.08, 0.04], 0.001)));
}

function smartStation(put) {
  put(WHITE, (m) => box(m, [-0.06, 0.06], [0.22, 0.42], [-0.03, 0.03], 0.012));
  put(PANEL, (m) => box(m, [-0.058, 0.058], [0.34, 0.415], [0.0, 0.031], 0.01));
  put("glossBlack", (m) => frontPatch(m, [-0.045, 0.045], [0.355, 0.405], 0.032));
  put(YELLOW, (m) => frontPatch(m, [-0.058, 0.058], [0.33, 0.338], 0.0315));
  put("#c9ced2", (m) => disc(m, 0, 0, 0.012, 0.2, 0.22, 16));
  cable(put, WHITE, [[0, 0.2, 0], [0, 0.08, 0.02], [0.06, 0.012, 0.04], [0.14, 0.03, 0.03], [0.18, 0.12, 0.0], [0.18, 0.2, 0]], 0.008);
  put("#d5d9dc", (m) => lathe(m, [[0, 0.2], [0.014, 0.2], [0.014, 0.36], [0.02, 0.37], [0.02, 0.4], [0, 0.4]], { segments: 20, place: moveTo(0.18, 0, 0) }));
  put(YELLOW, (m) => disc(m, 0.18, 0, 0.012, 0.4, 0.42, 16));
  put(WHITE, (m) => box(m, [0.15, 0.21], [0.3, 0.318], [-0.008, 0.008], 0.006));
}

const BUILDERS = {
  advanceEdi: (put) => arium(put, {}),
  advanceRo: (put) => arium(put, {}),
  comfort1: (put) => arium(put, { arm: true }),
  comfort2: (put) => arium(put, { arm: true, strip: true }),
  miniPlus,
  pro: (put) => arium(put, { arm: true, strip: true }),
  smartStation,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.advanceEdi)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
