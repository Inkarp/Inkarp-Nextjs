// Affinité Instruments SPR, drawn from the product photos: the P4PRO with
// AffiPump (white housing with blue edge lines, black top, sample caps,
// front fluid connectors) and the low P4SPR. Affilabs.core (software)
// is drawn as its two displays in software.js. No lettering, logos or readings.

import { cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe } from "./kit";

const WHITE = "#f3f4f6";
const BLUE = "#3a3fd0";
const BLACK = "#1c1d20";

function connector(put, x, y, z, colour) {
  put("#e6e8ea", (m) => lathe(m, [[0.012, 0], [0.012, 0.008], [0, 0.009]], { segments: 14, place: along([x, y, z], [0, 0, 1]) }));
  put(colour, (m) => lathe(m, [[0.006, 0.008], [0.006, 0.014], [0, 0.015]], { segments: 12, place: along([x, y, z], [0, 0, 1]) }));
}

function p4pro(put) {
  const c = cabinet(put, { w: 0.38, d: 0.38, h: 0.2, body: WHITE, radius: 0.035 });
  put(BLUE, (m) => [0.004, c.top - 0.012].forEach((y) => box(m, [-0.191, 0.191], [y, y + 0.008], [-0.191, 0.191], 0.036)));
  put(BLACK, (m) => box(m, [-0.18, 0.18], [c.top, c.top + 0.02], [-0.18, 0.18], 0.03));
  put(WHITE, (m) => disc(m, 0.02, -0.04, 0.045, c.top + 0.02, c.top + 0.045, 32));
  put(WHITE, (m) => disc(m, -0.1, -0.06, 0.016, c.top + 0.02, c.top + 0.035, 18));
  put("#e9ebee", (m) => [-0.12, 0.05].forEach((x) => frontPatch(m, [x - 0.06, x + 0.06], [0.04, 0.16], c.front + 0.0015)));
  [[-0.16, 0.12, BLUE], [-0.08, 0.12, BLACK], [-0.16, 0.07, BLUE], [-0.08, 0.07, BLACK]].forEach(([x, y, col]) => connector(put, x, y, c.front, col));
  range(0.02, 0.08, 2).forEach((x) => range(0.07, 0.13, 2).forEach((y) => connector(put, x, y, c.front, BLACK)));
  put(BLUE, (m) => frontPatch(m, [0.13, 0.16], [0.07, 0.13], c.front + 0.0015));
}

function p4spr(put) {
  const c = cabinet(put, { w: 0.4, d: 0.24, h: 0.07, body: WHITE, radius: 0.02 });
  put(BLUE, (m) => box(m, [-0.201, 0.201], [0.004, 0.012], [-0.121, 0.121], 0.021));
  put(BLACK, (m) => box(m, [-0.19, 0.19], [c.top, c.top + 0.015], [-0.11, 0.11], 0.016));
  put("#2e3033", (m) => box(m, [-0.08, 0.08], [c.top + 0.015, c.top + 0.05], [-0.05, 0.05], 0.01));
  put("#c9ccd0", (m) => box(m, [-0.05, 0.05], [c.top + 0.05, c.top + 0.06], [-0.03, 0.03], 0.006));
  put("#2a2c2f", (m) => frontPatch(m, [-0.15, 0.15], [0.02, 0.055], c.front + 0.0015));
  range(-0.12, 0.12, 4).forEach((x) => connector(put, x, 0.037, c.front, BLACK));
}

const BUILDERS = { p4pro, p4spr };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.p4pro)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
