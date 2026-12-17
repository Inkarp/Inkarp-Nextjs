// FOM Technologies range, drawn from the product photos: roll-to-roll and
// drum slot-die coating lines, sheet-based coaters, and the slot-die
// coating heads in PEEK and steel. FOM red frames, film rolls, steel drums.
// No lettering or logos.

import { cabinet, cable, painter, range, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, rod } from "./kit";

const RED = "#c3161c";
const DARK = "#34373a";
const GREY = "#d6d9db";
const FILM = "#c9a46e";
const PEEK = "#d8d4c8";
const STEEL = "steel";

/** A horizontal roller or film roll along z at (x, y). */
function roll(put, colour, x, y, r, [z0, z1], core = null) {
  put(colour, (m) => lathe(m, [[0, 0], [r, 0], [r, 0], [r, z1 - z0], [r, z1 - z0], [0, z1 - z0]], { segments: 32, place: along([x, y, z0], [0, 0, 1]) }));
  if (core) put(core, (m) => [z0 - 0.002, z1].forEach((z) => lathe(m, [[0, 0], [r * 0.35, 0], [r * 0.35, 0.002], [0, 0.002]], { segments: 20, place: along([x, y, z], [0, 0, 1]) })));
}

/** A coating head on a short carriage. */
function head(put, x, y, z, w = 0.12) {
  put(STEEL, (m) => box(m, [x - w / 2, x + w / 2], [y, y + 0.04], [z - 0.03, z + 0.03], 0.006));
  put(DARK, (m) => box(m, [x - 0.03, x + 0.03], [y + 0.04, y + 0.1], [z - 0.025, z + 0.025], 0.008));
  put("#1d1f21", (m) => rod(m, [x + 0.02, y + 0.1, z], [x + 0.05, y + 0.16, z - 0.03], 0.006, 8));
}

/** A touch panel on a short arm. */
function panel(put, x, y, z) {
  put(DARK, (m) => rod(m, [x, y - 0.12, z - 0.03], [x, y, z - 0.03], 0.01, 10));
  put(DARK, (m) => box(m, [x - 0.06, x + 0.06], [y, y + 0.08], [z - 0.03, z - 0.01], 0.008));
  put("glossBlack", (m) => frontPatch(m, [x - 0.052, x + 0.052], [y + 0.008, y + 0.072], z - 0.009));
}

/** Red side frames joined by rails, with dark cut-outs showing the rolls. */
function frame(put, { x0, x1, h, d = 0.4, cuts = [], legs = 0.05, colour = RED }) {
  const zs = [-d / 2, d / 2 - 0.02];
  put(DARK, (m) => [x0 + 0.04, x1 - 0.04].forEach((x) => zs.forEach((z) => box(m, [x - 0.02, x + 0.02], [0, legs], [z, z + 0.02], 0.005))));
  put(colour, (m) => zs.forEach((z) => box(m, [x0, x1], [legs, legs + h], [z, z + 0.02], 0.01)));
  put(colour, (m) => box(m, [x0, x1], [legs, legs + 0.04], [-d / 2 + 0.02, d / 2 - 0.02], 0.004));
  put("#1f2123", (m) => cuts.forEach(([cx, cy, r]) => lathe(m, [[r, 0], [r, 0.002], [0, 0.002]], { segments: 30, place: along([cx, legs + cy, d / 2 + 0.0005], [0, 0, 1]) })));
  return legs + h;
}

function alphaR2R(put) {
  const top = frame(put, { x0: -0.45, x1: 0.45, h: 0.36, cuts: [[-0.2, 0.14, 0.1], [0.05, 0.14, 0.1], [0.28, 0.14, 0.09]] });
  [-0.2, 0.05, 0.28].forEach((x) => roll(put, FILM, x, 0.19, 0.08, [-0.16, 0.16], "#8a6d43"));
  put(RED, (m) => box(m, [-0.45, 0.45], [top, 0.72], [-0.2, -0.17], 0.01));
  cabinet(put, { at: [-0.18, -0.02], w: 0.26, d: 0.26, h: 0.12, body: RED, radius: 0.012, legs: null, patches: [{ x: [-0.1, 0.1], y: [0.03, 0.09], colour: "#e9d9b8" }] });
  put(RED, (m) => box(m, [0.04, 0.3], [top, top + 0.12], [-0.15, 0.11], 0.012));
  put(GREY, (m) => box(m, [-0.4, 0.42], [top - 0.01, top + 0.005], [-0.12, 0.16], 0.004));
  head(put, -0.18, top + 0.12, 0.0);
  panel(put, 0.52, 0.42, 0.15);
}

function arcRC(put) {
  put(DARK, (m) => box(m, [-0.42, 0.42], [0, 0.04], [-0.24, 0.24], 0.02));
  cabinet(put, { at: [-0.32, 0], w: 0.16, d: 0.44, h: 0.48, body: RED, radius: 0.02, legs: null, patches: [{ x: [-0.05, 0.05], y: [0.2, 0.3], colour: "#e3e5e7" }] });
  cabinet(put, { at: [0.32, 0], w: 0.16, d: 0.44, h: 0.48, body: RED, radius: 0.02, legs: null, panels: [{ x: [-0.06, 0.06], y: [0.24, 0.42], colour: RED, t: 0.004, keys: [[-0.03, 0.39, 0.012, "#ef4b4b"], [0.03, 0.39, 0.012, "#f2f3f3"], [-0.03, 0.34, 0.012, "#f2f3f3"], [0.03, 0.34, 0.012, "#4bd16a"], [-0.03, 0.29, 0.012, "#f2f3f3"], [0.03, 0.29, 0.012, "#f2f3f3"]] }] });
  put(STEEL, (m) => lathe(m, [[0.06, 0], [0.19, 0], [0.19, 0.02], [0.19, 0.46], [0.19, 0.48], [0.06, 0.48]], { segments: 56, place: along([-0.24, 0.28, 0], [1, 0, 0]) }));
  put(DARK, (m) => [-1, 1].forEach((s) => box(m, [s * 0.24 - 0.02, s * 0.24 + 0.02], [0.48, 0.56], [-0.06, 0.06], 0.008)));
  put(DARK, (m) => box(m, [-0.26, 0.26], [0.53, 0.57], [-0.05, 0.05], 0.008));
  head(put, 0, 0.47, 0.04, 0.16);
}

function nanoRC(put) {
  cabinet(put, { w: 0.6, d: 0.42, h: 0.34, body: GREY, radius: 0.03, legs: { h: 0.03, colour: DARK, inset: 0.05 }, patches: [{ x: [-0.13, 0.13], y: [0.02, 0.3], colour: "#2a2c2e" }] });
  put(RED, (m) => [-0.31, 0.29].forEach((x) => box(m, [x, x + 0.02], [0.03, 0.37], [-0.21, 0.21], 0.008)));
  put(RED, (m) => box(m, [-0.3, -0.14], [0.37, 0.38], [-0.21, 0.21], 0.004));
  put(RED, (m) => box(m, [0.14, 0.3], [0.37, 0.38], [-0.21, 0.21], 0.004));
  put(STEEL, (m) => lathe(m, [[0.04, 0], [0.13, 0], [0.13, 0.24], [0.04, 0.24]], { segments: 48, place: along([-0.12, 0.19, 0.12], [1, 0, 0]) }));
  put(DARK, (m) => box(m, [-0.12, 0.12], [0.37, 0.42], [-0.06, 0.04], 0.008));
  head(put, 0, 0.42, 0, 0.1);
  wedge(put, { x: -0.2, z: 0.05, w: 0.14, d: 0.1, back: 0.04, front: 0.015, colour: GREY, radius: 0.01, screen: 0.012 });
}

function moduleBox(put, x0, x1, y, h, z0 = -0.15, z1 = 0.15, colour = RED) {
  put(colour, (m) => box(m, [x0, x1], [y, y + h], [z0, z1], 0.012));
  put("#2a2c2e", (m) => frontPatch(m, [x0 + 0.03, x1 - 0.03], [y + h * 0.3, y + h * 0.75], z1 + 0.001));
  put({ color: [0.9, 0.95, 1], shine: 120, spec: 0.8, alpha: 0.25, glass: true }, (m) => frontPatch(m, [x0 + 0.03, x1 - 0.03], [y + h * 0.3, y + h * 0.75], z1 + 0.003));
}

function compactModulo(put) {
  const top = frame(put, { x0: -0.38, x1: 0.38, h: 0.3, d: 0.36, colour: GREY, cuts: [[-0.22, 0.12, 0.07], [0.22, 0.12, 0.07]], legs: 0.12 });
  [-0.22, 0.22].forEach((x) => roll(put, FILM, x, 0.24, 0.06, [-0.14, 0.14], "#8a6d43"));
  moduleBox(put, -0.2, 0.06, top, 0.16);
  moduleBox(put, 0.08, 0.32, top, 0.16);
  put(RED, (m) => box(m, [-0.4, -0.34], [0.12, top + 0.2], [-0.18, 0.18], 0.01));
}

function modulo(put) {
  const top = frame(put, { x0: -0.8, x1: 0.8, h: 0.2, d: 0.32, colour: GREY, legs: 0.1, cuts: [[-0.7, 0.1, 0.06], [0.7, 0.1, 0.06]] });
  range(-0.55, 0.55, 5).forEach((x) => moduleBox(put, x - 0.12, x + 0.12, top, 0.14, -0.13, 0.13));
  [-0.7, 0.7].forEach((x) => roll(put, FILM, x, 0.2, 0.06, [-0.12, 0.12], "#8a6d43"));
  put(RED, (m) => box(m, [-0.82, 0.82], [top - 0.02, top], [-0.16, 0.16], 0.004));
}

function omega(put, { short = false } = {}) {
  const x1 = short ? 0.4 : 0.55;
  const top = frame(put, { x0: -x1, x1, h: 0.28, d: 0.4, cuts: short ? [[-0.15, 0.13, 0.08], [0.1, 0.13, 0.08]] : [[-0.25, 0.13, 0.08], [0.0, 0.13, 0.08], [0.3, 0.13, 0.07]] });
  (short ? [-0.15, 0.1] : [-0.25, 0.0, 0.3]).forEach((x) => roll(put, FILM, x, 0.18, 0.07, [-0.17, 0.17], "#8a6d43"));
  put(RED, (m) => box(m, [-x1, x1], [top, top + 0.02], [-0.2, 0.2], 0.006));
  moduleBox(put, -x1 + 0.05, -0.02, top + 0.02, 0.14, -0.16, 0.16);
  moduleBox(put, 0.02, x1 - 0.05, top + 0.02, 0.14, -0.16, 0.16);
  if (short) put("#2a2c2e", (m) => box(m, [-x1 - 0.06, -x1], [0.05, top + 0.12], [-0.18, 0.18], 0.01));
  else put(GREY, (m) => box(m, [x1, x1 + 0.08], [0.05, top], [-0.16, 0.16], 0.01));
}

function photon(put) {
  put(DARK, (m) => box(m, [-0.5, 0.5], [0, 0.03], [-0.22, 0.22], 0.02));
  put(RED, (m) =>
    [-0.21, 0.19].forEach((z) => {
      box(m, [-0.48, 0.48], [0.03, 0.26], [z, z + 0.02], 0.04);
      box(m, [-0.3, 0.3], [0.03, 0.1], [z - 0.001, z + 0.021], 0.03);
    })
  );
  [-0.36, 0.36].forEach((x) => roll(put, "#1f2123", x, 0.2, 0.06, [-0.19, 0.19]));
  put("#1f2123", (m) => box(m, [-0.36, 0.36], [0.255, 0.265], [-0.18, 0.18], 0.004));
  put("#2b2e31", (m) => box(m, [-0.3, 0.3], [0.27, 0.58], [-0.22, -0.18], 0.01));
  put("#1a1c1e", (m) => range(-0.27, 0.27, 12).forEach((x) => box(m, [x - 0.008, x + 0.008], [0.3, 0.55], [-0.18, -0.165], 0.002)));
  put(RED, (m) => {
    box(m, [-0.42, -0.36], [0.26, 0.62], [-0.06, 0.06], 0.01);
    box(m, [-0.42, -0.2], [0.56, 0.62], [-0.06, 0.06], 0.01);
  });
  head(put, -0.26, 0.42, 0.04, 0.14);
}

/** Sheet-based coater: a base, a coating bed and a gantry carrying the head. */
function sheetCoater(put, { base = RED, gantry = DARK, w = 0.7, d = 0.46, h = 0.22, controls = true }) {
  cabinet(put, { w, d, h, body: base, radius: 0.02, legs: { h: 0.025, colour: DARK, inset: 0.05 }, patches: base === RED ? [] : [{ x: [-w / 2, w / 2], y: [h - 0.03, h - 0.01], colour: RED }] });
  const top = h + 0.025;
  put(GREY, (m) => box(m, [-w / 2 + 0.02, w / 2 - 0.02], [top, top + 0.015], [-d / 2 + 0.02, d / 2 - 0.02], 0.01));
  put("#7d8287", (m) => box(m, [-w * 0.32, w * 0.22], [top + 0.015, top + 0.022], [-d * 0.32, d * 0.32], 0.004));
  put(gantry, (m) => {
    [-1, 1].forEach((s) => box(m, [-w * 0.18 - 0.025, -w * 0.18 + 0.025], [top, top + 0.24], [s * d * 0.38 - 0.02, s * d * 0.38 + 0.02], 0.008));
    box(m, [-w * 0.18 - 0.03, -w * 0.18 + 0.03], [top + 0.2, top + 0.26], [-d * 0.4, d * 0.4], 0.01);
  });
  head(put, -w * 0.18, top + 0.06, 0, d * 0.5);
  if (controls) {
    put("#1f2123", (m) => box(m, [w * 0.25, w * 0.45], [top, top + 0.012], [d * 0.1, d * 0.42], 0.006));
    put("glossBlack", (m) => box(m, [w * 0.27, w * 0.4], [top + 0.012, top + 0.016], [d * 0.14, d * 0.3], 0.004));
    put("#ef4b4b", (m) => disc(m, w * 0.42, d * 0.36, 0.015, top + 0.012, top + 0.024, 16));
  }
}

// ---- Slot-die heads ---------------------------------------------------------

function screws(put, xs, y, z, axis = "z") {
  put(STEEL, (m) => xs.forEach((x) => lathe(m, [[0.009, 0], [0.009, 0.004], [0.004, 0.005], [0, 0.005]], { segments: 16, place: along(axis === "z" ? [x, y, z] : [x, z, y], axis === "z" ? [0, 0, 1] : [0, 1, 0]) })));
  put("#2a2c2e", (m) => xs.forEach((x) => lathe(m, [[0.004, 0.005], [0, 0.0055]], { segments: 6, place: along(axis === "z" ? [x, y, z] : [x, z, y], axis === "z" ? [0, 0, 1] : [0, 1, 0]) })));
}

function peekHead(put, w) {
  put(PEEK, (m) => box(m, [-w / 2, w / 2], [0, 0.085], [-0.035, -0.008], 0.01));
  put(PEEK, (m) => box(m, [-w / 2, w / 2], [0, 0.055], [-0.008, 0.03], 0.008));
  put(PEEK, (m) => box(m, [-w / 2 - 0.012, -w / 2 + 0.01], [0.015, 0.04], [-0.002, 0.024], 0.004));
  put("#5c5a54", (m) => lathe(m, [[0.009, 0], [0.009, 0.003], [0, 0.003]], { segments: 18, place: along([0, 0.072, -0.0075], [0, 0, 1]) }));
  const n = Math.max(2, Math.round(w / 0.05));
  screws(put, range(-w / 2 + 0.015, w / 2 - 0.015, n), 0.044, 0.03);
  screws(put, range(-w / 2 + 0.015, w / 2 - 0.015, n), 0.014, 0.03);
}

function steelHead(put, w, { port = false } = {}) {
  put(STEEL, (m) => box(m, [-w / 2, w / 2], [0.012, 0.04], [-0.04, 0.04], 0.004));
  put("aluminium", (m) => box(m, [-w / 2 + 0.002, w / 2 - 0.002], [0, 0.014], [-0.03, 0.03], 0.003));
  const n = Math.max(2, Math.round(w / 0.035));
  screws(put, range(-w / 2 + 0.012, w / 2 - 0.012, n), 0.025, 0.04, "y");
  screws(put, range(-w / 2 + 0.012, w / 2 - 0.012, n), -0.025, 0.04, "y");
  if (port) put("#8a8f94", (m) => lathe(m, [[0.012, 0.04], [0.02, 0.042], [0, 0.042]], { segments: 20 }));
}

function sd300(put) {
  steelHead(put, 0.45);
  put(RED, (m) => box(m, [-0.2, 0.2], [0.04, 0.043], [-0.035, -0.005], 0.002));
  put("#1f2123", (m) => box(m, [0.12, 0.2], [0.043, 0.06], [-0.02, 0.0], 0.006));
  cable(put, "#1f2123", [[0.2, 0.05, -0.01], [0.27, 0.08, -0.03], [0.3, 0.12, -0.06]], 0.005);
  cable(put, "#8a8f94", [[0.18, 0.05, 0.0], [0.24, 0.1, 0.0], [0.26, 0.14, -0.02]], 0.003);
}

function sd500(put) {
  put("#8a8f94", (m) => box(m, [-0.32, 0.32], [0, 0.03], [-0.05, 0.05], 0.004));
  put(STEEL, (m) => box(m, [-0.3, 0.3], [0.03, 0.08], [-0.035, 0.035], 0.006));
  screws(put, range(-0.27, 0.27, 9), 0.035, 0.08, "y");
  put(RED, (m) => [-0.24, 0.24].forEach((x) => box(m, [x - 0.015, x + 0.015], [0.08, 0.16], [-0.012, 0.012], 0.004)));
  put(RED, (m) => box(m, [-0.26, 0.26], [0.15, 0.17], [-0.015, 0.015], 0.006));
  put(STEEL, (m) => rod(m, [-0.24, 0.16, 0], [0.24, 0.16, 0], 0.01, 12));
}

const BUILDERS = {
  alphaR2R,
  alphaSC: (put) => sheetCoater(put, { base: GREY, gantry: RED, w: 0.66, controls: false }),
  arcRC,
  compactModulo,
  modulo,
  nanoRC,
  omega: (put) => omega(put),
  omicron: (put) => omega(put, { short: true }),
  photon,
  scalarSC: (put) => sheetCoater(put, { w: 0.62, d: 0.42 }),
  vectorSC: (put) => sheetCoater(put, { w: 0.74, d: 0.5, h: 0.3 }),
  peek25: (put) => peekHead(put, 0.1),
  peek50: (put) => peekHead(put, 0.14),
  peek100: (put) => peekHead(put, 0.21),
  peek200: (put) => peekHead(put, 0.33),
  steel25: (put) => steelHead(put, 0.09, { port: true }),
  steel50: (put) => steelHead(put, 0.14),
  steel100: (put) => steelHead(put, 0.21),
  steel200: (put) => steelHead(put, 0.33),
  sd300,
  sd500,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.alphaR2R)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
