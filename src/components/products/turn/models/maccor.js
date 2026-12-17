// Maccor battery and cell test systems, drawn from the product photos: the
// black cabinets with rows of channel modules (Model 4200, 4300, 4304), the
// Series 4000 twin towers, the Series 4600 cabinet with its connector rack,
// and the Model 4400 in its carry case. Indicator lights are plain colour;
// no lettering, logos or readings.

import { cabinet, painter, range } from "./archetypes";
import { box, collector, describe, disc, frontPatch, lathe, moveTo } from "./kit";

const BLACK = "#1c1d1f";
const MODULE = "#e6e8ea";
const RED = "#d42a2a";
const GREEN = "#2fae55";
const BLUE = "#2a5fc0";

/** A grid of channel modules on a front face at z: light tiles, each with an indicator. */
function modules(put, [x0, x1], [y0, y1], z, cols, rows, { tile = MODULE, led = RED, gap = 0.006 } = {}) {
  const cw = (x1 - x0) / cols;
  const rh = (y1 - y0) / rows;
  put(tile, (m) => range(0, cols - 1, cols).forEach((i) => range(0, rows - 1, rows).forEach((j) => frontPatch(m, [x0 + i * cw + gap / 2, x0 + (i + 1) * cw - gap / 2], [y0 + j * rh + rh * 0.55, y0 + (j + 1) * rh - gap / 2], z))));
  put(led, (m) => range(0, cols - 1, cols).forEach((i) => range(0, rows - 1, rows).forEach((j) => frontPatch(m, [x0 + i * cw + cw * 0.3, x0 + i * cw + cw * 0.55], [y0 + j * rh + gap, y0 + j * rh + rh * 0.45], z))));
}

function handle(put, x, z, y, len = 0.12) {
  put("#4a4d51", (m) => {
    [x - len / 2, x + len / 2].forEach((hx) => box(m, [hx - 0.008, hx + 0.008], [y, y + 0.03], [z - 0.008, z + 0.008], 0.003));
    box(m, [x - len / 2 - 0.008, x + len / 2 + 0.008], [y + 0.024, y + 0.036], [z - 0.01, z + 0.01], 0.005);
  });
}

function vents(put, [x0, x1], [y0, y1], z, n = 6) {
  put("#3a3c3f", (m) => range(y0, y1, n).forEach((y) => frontPatch(m, [x0, x1], [y, y + (y1 - y0) / n / 2], z)));
}

function m4200(put) {
  const c = cabinet(put, { w: 0.6, d: 0.62, h: 0.56, body: BLACK, radius: 0.012, legs: { h: 0.015, colour: "#0f1011", inset: 0.05 } });
  modules(put, [-0.25, 0.25], [0.36, 0.43], c.front + 0.0015, 8, 1);
  modules(put, [-0.25, 0.25], [0.27, 0.34], c.front + 0.0015, 8, 1);
  vents(put, [-0.25, 0.25], [0.15, 0.24], c.front + 0.0015, 5);
  put(MODULE, (m) => frontPatch(m, [-0.2, 0.2], [0.115, 0.13], c.front + 0.0015));
  put(BLUE, (m) => frontPatch(m, [-0.25, 0.25], [0.05, 0.1], c.front + 0.0015));
  put(MODULE, (m) => range(-0.23, 0.23, 12).forEach((x) => frontPatch(m, [x - 0.008, x + 0.008], [0.06, 0.09], c.front + 0.002)));
}

function m4300(put) {
  const c = cabinet(put, { w: 0.3, d: 0.62, h: 0.7, body: BLACK, radius: 0.01, legs: { h: 0.015, colour: "#0f1011", inset: 0.04 } });
  handle(put, 0, -0.1, c.top);
  modules(put, [-0.12, 0.12], [0.44, 0.62], c.front + 0.0015, 4, 3);
  put(MODULE, (m) => frontPatch(m, [-0.12, 0.12], [0.33, 0.37], c.front + 0.0015));
  put(BLUE, (m) => frontPatch(m, [-0.12, 0.12], [0.06, 0.3], c.front + 0.0015));
  put(MODULE, (m) => range(-0.1, 0.1, 6).forEach((x) => range(0.09, 0.27, 4).forEach((y) => frontPatch(m, [x - 0.01, x + 0.01], [y - 0.012, y + 0.012], c.front + 0.002))));
}

function m4304(put) {
  const c = cabinet(put, { w: 0.28, d: 0.62, h: 0.42, body: BLACK, radius: 0.01 });
  put("#b8a98c", (m) => box(m, [-0.1, 0.1], [0.0, 0.015], [c.front - 0.01, c.front + 0.02], 0.004));
  handle(put, 0, -0.12, c.top);
  modules(put, [-0.1, 0.1], [0.24, 0.32], c.front + 0.0015, 2, 2);
  vents(put, [-0.11, 0.11], [0.08, 0.2], c.front + 0.0015, 7);
  vents(put, [-0.11, 0.11], [0.34, 0.37], c.front + 0.0015, 2);
}

function m4400(put) {
  put(BLACK, (m) => box(m, [-0.26, 0.26], [0.0, 0.38], [-0.08, 0.08], 0.03));
  put("#2a2c2f", (m) => [0.06, 0.32].forEach((y) => box(m, [-0.265, 0.265], [y, y + 0.012], [-0.085, 0.085], 0.03)));
  put("#2a2c2f", (m) => [-0.2, 0.2].forEach((x) => box(m, [x - 0.02, x + 0.02], [0.0, 0.38], [-0.083, 0.083], 0.01)));
  put("#3a3c3f", (m) => [-0.05, 0.05].forEach((x) => box(m, [x - 0.02, x + 0.02], [0.37, 0.39], [-0.03, 0.03], 0.008)));
  put("#2a2c2f", (m) => box(m, [-0.07, 0.07], [0.42, 0.44], [-0.02, 0.02], 0.01));
  put("#2a2c2f", (m) => [-0.06, 0.06].forEach((x) => box(m, [x - 0.01, x + 0.01], [0.385, 0.44], [-0.015, 0.015], 0.004)));
}

function tower(put, x, { w = 0.3, d = 0.5, h = 1.0 } = {}) {
  const c = cabinet(put, { w, d, h, at: [x, 0], body: BLACK, radius: 0.008, sides: "#eceeef" });
  modules(put, [x - w / 2 + 0.03, x + w / 2 - 0.03], [0.18, 0.88], c.front + 0.0015, 2, 14);
  put("#3a3c3f", (m) => frontPatch(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [0.04, 0.16], c.front + 0.0015));
  put(MODULE, (m) => frontPatch(m, [x - 0.05, x + 0.05], [0.92, 0.95], c.front + 0.0015));
  put(BLACK, (m) => {
    disc(m, x - 0.04, -0.05, 0.05, h, h + 0.08, 28);
    disc(m, x + 0.06, -0.05, 0.03, h, h + 0.05, 20);
  });
  put("#3a3c3f", (m) => lathe(m, [[0.05, h + 0.08], [0.055, h + 0.085], [0, h + 0.085]], { segments: 28, place: moveTo(x - 0.04, 0, -0.05) }));
}

function s4000(put) {
  tower(put, -0.16);
  tower(put, 0.16);
}

function s4600(put) {
  const c = cabinet(put, { w: 0.32, d: 0.62, h: 0.62, at: [-0.14, 0], body: BLACK, radius: 0.01 });
  handle(put, -0.14, -0.12, c.top);
  modules(put, [-0.27, -0.01], [0.08, 0.55], c.front + 0.0015, 3, 7, { led: GREEN });
  put(MODULE, (m) => frontPatch(m, [-0.29, -0.275], [0.2, 0.5], c.front + 0.0015));
  put("#b8a98c", (m) => box(m, [-0.24, -0.04], [0.0, 0.015], [c.front - 0.01, c.front + 0.02], 0.004));
  const r = cabinet(put, { w: 0.16, d: 0.3, h: 0.7, at: [0.22, 0.12], body: BLACK, radius: 0.008 });
  modules(put, [0.155, 0.285], [0.04, 0.66], r.front + 0.0015, 3, 18, { tile: "#d9dcdf", led: "#5a5d61", gap: 0.008 });
  put(BLACK, (m) => disc(m, 0.22, 0.1, 0.035, r.top, r.top + 0.06, 24));
}

const BUILDERS = { m4200, m4300, m4304, m4400, s4000, s4600 };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.m4200)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
