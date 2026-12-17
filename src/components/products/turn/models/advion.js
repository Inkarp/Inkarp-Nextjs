// Advion Interchim Scientific range, drawn from the product photos: the
// puriFlash cabinets with their top screens, the XS-Vap, the AS-1
// autosampler and puriVap-6, the expression CMS (alone and with Plate
// Express), the AVANT (U)HPLC stack, SOLATION ICP-MS and TriVersa NanoMate.
// The splashes, flasks and columns around some photos are not drawn.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, rod } from "./kit";

const NAVY = "#1f2f7a";
const BLUE = "#2a46b8";
const GREY = "#c9cdd2";
const WHITE = "#eef0f2";
const BLACK = "#1c1e22";

/** A screen standing on top of a unit. */
function topScreen(put, x, y, z, w = 0.2) {
  put(GREY, (m) => box(m, [x - 0.02, x + 0.02], [y, y + 0.04], [z - 0.02, z + 0.02], 0.006));
  put(BLACK, (m) => box(m, [x - w / 2, x + w / 2], [y + 0.04, y + 0.04 + w * 0.62], [z - 0.015, z + 0.01], 0.01));
  put("glossBlack", (m) => frontPatch(m, [x - w / 2 + 0.008, x + w / 2 - 0.008], [y + 0.048, y + 0.032 + w * 0.62], z + 0.0105));
}

/** puriFlash cabinet: navy body, glass front over a dark bay, side tubing and pump heads, screen on top. */
function puriflash(put, { w = 0.36, d = 0.42, h = 0.62, screen = 0.24 } = {}) {
  cabinet(put, {
    w,
    d,
    h,
    body: NAVY,
    radius: 0.03,
    legs: { h: 0.02, colour: BLACK, inset: 0.04 },
    doors: [{ x: [-w / 2 + 0.03, w / 2 - 0.08], y: [0.06, h - 0.06], colour: NAVY, window: { x: [-w / 2 + 0.05, w / 2 - 0.1], y: [0.1, h - 0.1], interior: "#141a33", shelves: 2, shelfColour: "#3a4a8a" } }],
    panels: [{ x: [w / 2 - 0.07, w / 2 - 0.02], y: [0.2, h - 0.12], colour: GREY, t: 0.01 }],
  });
  put("#5aa6e0", (m) => frontPatch(m, [-w / 2 + 0.05, w / 2 - 0.1], [h - 0.11, h - 0.1], d / 2 + 0.035));
  put("steel", (m) => [0.3, 0.42].forEach((y) => lathe(m, [[0.016, 0], [0.016, 0.02], [0, 0.022]], { segments: 16, place: along([w / 2 - 0.045, y, d / 2 + 0.01], [0, 0, 1]) })));
  cable(put, "#e9ebec", [[w / 2 - 0.045, h - 0.14, d / 2 + 0.03], [w / 2 + 0.02, h - 0.2, d / 2], [w / 2 + 0.03, 0.2, d / 2 - 0.05]], 0.004);
  topScreen(put, 0, h, -0.05, screen);
}

function xsVap(put) {
  cabinet(put, {
    w: 0.5,
    d: 0.46,
    h: 0.58,
    body: BLUE,
    radius: 0.03,
    legs: { h: 0.02, colour: BLACK, inset: 0.04 },
    doors: [{ x: [-0.23, 0.2], y: [0.04, 0.42], colour: BLUE, window: { x: [-0.21, 0.18], y: [0.06, 0.4], interior: "#c9d6ef", shelves: 1, items: [tubes] }, handle: { type: "bar", x: 0.21, y: 0.24, len: 0.2, colour: BLACK } }],
    panels: [{ x: [-0.22, -0.02], y: [0.44, 0.56], colour: BLACK, t: 0.008, screen: { x: [-0.21, -0.03], y: [0.45, 0.55] } }],
    gauges: [[0.06, 0.5, 0.035]],
  });
  put(BLACK, (m) => disc(m, 0.14, 0.23, 0.035, 0.6, 0.62, 24));
}

function tubes(put, { x, y, z }) {
  put({ ...MATERIALS.glass, alpha: 0.45 }, (m) => range(x[0] + 0.03, x[1] - 0.03, 10).forEach((tx) => box(m, [tx - 0.01, tx + 0.01], [y[0] + 0.04, y[0] + 0.2], [z, z + 0.008], 0.004)));
}

/** AS-1 autosampler: base with tube racks under a gantry, a white column. */
function as1(put) {
  cabinet(put, { w: 0.5, d: 0.4, h: 0.06, body: "#d8dbde", radius: 0.02, legs: { h: 0.01, colour: BLACK, inset: 0.04 } });
  const colours = ["#e23b8a", "#3ab0e0", "#7c3ae0", "#3ae08c"];
  const xs = range(-0.18, 0.12, 8);
  const zs = range(-0.12, 0.1, 5);
  put({ ...MATERIALS.glass, color: [0.9, 0.9, 0.95] }, (m) => xs.forEach((x) => zs.forEach((z) => lathe(m, [[0.012, 0.06], [0.012, 0.2], [0.014, 0.2]], { segments: 10, place: moveTo(x, 0, z) }))));
  colours.forEach((c, k) => put(c, (m) => xs.forEach((x, i) => i % 4 === k && zs.forEach((z) => disc(m, x, z, 0.011, 0.065, 0.13, 10)))));
  put(WHITE, (m) => box(m, [0.18, 0.24], [0.06, 0.5], [-0.15, 0.1], 0.015));
  put(WHITE, (m) => box(m, [-0.24, 0.24], [0.42, 0.5], [-0.17, -0.1], 0.015));
  put(WHITE, (m) => box(m, [-0.1, -0.04], [0.28, 0.48], [-0.1, -0.02], 0.01));
  put("steel", (m) => rod(m, [-0.07, 0.28, -0.06], [-0.07, 0.22, -0.06], 0.003, 6));
}

/** puriVap-6: base with six positions, needles and lines above. */
function purivap(put) {
  cabinet(put, { w: 0.44, d: 0.3, h: 0.12, body: GREY, radius: 0.02, legs: { h: 0.01, colour: BLACK, inset: 0.04 }, patches: range(-0.17, 0.12, 6).map((x) => ({ x: [x - 0.022, x + 0.022], y: [0.02, 0.1], colour: BLUE })) });
  put(WHITE, (m) => box(m, [0.15, 0.22], [0.0, 0.16], [-0.14, 0.14], 0.01));
  range(-0.17, 0.12, 6).forEach((x) => {
    put("glass", (m) => lathe(m, [[0.018, 0.12], [0.018, 0.26], [0.02, 0.26]], { segments: 14, place: moveTo(x, 0, 0.0) }));
    put("steel", (m) => rod(m, [x, 0.18, 0], [x, 0.36, 0], 0.002, 6));
    cable(put, "#e9ebec", [[x, 0.36, 0], [x, 0.42, -0.02], [x + 0.05, 0.44, -0.08]], 0.002, 6);
  });
  put("steel", (m) => box(m, [-0.21, 0.13], [0.3, 0.31], [-0.03, 0.03], 0.004));
}

/** expression CMS: tall navy housing with a curved top and a front panel. */
function expression(put, x = 0) {
  cabinet(put, { at: [x, 0], w: 0.4, d: 0.56, h: 0.5, body: NAVY, radius: 0.04, legs: { h: 0.02, colour: BLACK, inset: 0.05 }, patches: [{ x: [-0.08, 0.08], y: [0.1, 0.3], colour: "#e9ebef" }] });
  put(NAVY, (m) => lathe(m, [[0, 0], [0.2, 0], [0.2, 0.1], [0.14, 0.2], [0, 0.22]], { segments: 40, from: 0, to: Math.PI, place: (p, n) => [[p[0] + x, 0.52 + p[2] * 0.5, -0.03 + p[1] * 1.3], [n[0], n[2], n[1]]] }));
  put(NAVY, (m) => box(m, [x - 0.2, x + 0.2], [0.5, 0.62], [-0.28, 0.0], 0.04));
  put("glossBlack", (m) => frontPatch(m, [x - 0.06, x + 0.06], [0.22, 0.28], 0.2805));
}

function plateExpress(put) {
  expression(put, -0.12);
  cabinet(put, { at: [0.2, 0.18], w: 0.24, d: 0.2, h: 0.22, body: NAVY, radius: 0.03, legs: { h: 0.015, colour: BLACK, inset: 0.03 }, patches: [{ x: [-0.1, 0.1], y: [0.04, 0.16], colour: "#e9ebef" }] });
  put(BLACK, (m) => box(m, [0.08, 0.32], [0.0, 0.03], [0.28, 0.36], 0.01));
}

function avant(put) {
  cabinet(put, { at: [-0.1, 0], w: 0.3, d: 0.44, h: 0.16, body: NAVY, radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, patches: [{ x: [-0.13, 0.13], y: [0.02, 0.14], colour: "#2a3d9a" }] });
  // Two more modules stacked on it.
  put(NAVY, (m) => box(m, [-0.25, 0.05], [0.18, 0.34], [-0.22, 0.22], 0.012));
  put(NAVY, (m) => box(m, [-0.25, 0.05], [0.35, 0.51], [-0.22, 0.22], 0.012));
  put("#2a3d9a", (m) => [0.2, 0.37].forEach((y) => frontPatch(m, [-0.23, 0.03], [y, y + 0.12], 0.2205)));
  cabinet(put, { at: [0.22, 0], w: 0.3, d: 0.44, h: 0.26, body: NAVY, radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, patches: [{ x: [-0.13, 0.13], y: [0.02, 0.24], colour: "#2a3d9a" }] });
}

function solation(put) {
  cabinet(put, { at: [0.22, -0.05], w: 0.6, d: 0.7, h: 0.75, body: "#24306a", radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 } });
  cabinet(put, { at: [-0.35, 0.05], w: 0.55, d: 0.5, h: 0.4, body: "#24306a", radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 } });
  put(BLACK, (m) => box(m, [-0.12, -0.05], [0.3, 0.38], [0.2, 0.31], 0.01));
  put("#3a4a8a", (m) => frontPatch(m, [-0.06, 0.5], [0.66, 0.74], 0.3005));
}

function nanomate(put) {
  put(NAVY, (m) => box(m, [-0.26, 0.2], [0.05, 0.2], [-0.18, 0.16], 0.06));
  put({ ...MATERIALS.glass, alpha: 0.25 }, (m) => lathe(m, [[0, 0], [0.16, 0], [0.16, 0.06], [0.1, 0.12], [0, 0.13]], { segments: 36, from: 0, to: Math.PI, place: (p, n) => [[p[0] - 0.03, 0.2 + p[1], p[2] * 0.9 - 0.06], n] }));
  put("steel", (m) => box(m, [-0.12, 0.06], [0.2, 0.26], [-0.1, 0.0], 0.01));
  put(BLACK, (m) => box(m, [0.2, 0.28], [0.06, 0.18], [-0.14, 0.12], 0.02));
  put("#9aa0a6", (m) => box(m, [-0.32, -0.26], [0.1, 0.16], [-0.06, 0.06], 0.01));
  put(BLACK, (m) => [[-0.2, -0.1], [0.12, -0.1], [-0.2, 0.1], [0.12, 0.1]].forEach(([x, z]) => rod(m, [x, 0, z], [x, 0.06, z], 0.01, 8)));
}

const BUILDERS = {
  as1,
  avant,
  purivap,
  expression: (put) => expression(put),
  plateExpress,
  pf5030: (put) => puriflash(put, { h: 0.58 }),
  pf5050: (put) => puriflash(put, { h: 0.6 }),
  pf5250: (put) => puriflash(put, { w: 0.4, h: 0.66 }),
  pf5400: (put) => puriflash(put, { w: 0.42, h: 0.7 }),
  xs530: (put) => puriflash(put, { w: 0.3, d: 0.38, h: 0.46, screen: 0.2 }),
  xsVap,
  solation,
  nanomate,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.pf5030)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
