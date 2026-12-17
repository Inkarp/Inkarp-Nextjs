// METTLER TOLEDO range, drawn from the product photos: analytical, micro and
// precision balances, bench pH/conductivity meters on electrode stands,
// titrators, moisture analysers, density meter and refractometer with their
// terminals, melting point systems, the UV spectrophotometer and two
// handhelds. Screens are left blank; no lettering or logos. Props in the
// photos (samples, food, buffer sachets aside) are left out.

import { beaker, cabinet, cable, glassBox, painter, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, rod } from "./kit";

const WHITE = "#f1f2f2";
const LIGHT = "#dfe2e4";
const DARK = "#4b5056";
const GREEN = "#86c96f";
const RED_TUBE = "#d8452f";
const STEEL = "steel";

// ---- Balances --------------------------------------------------------------

/** Weighing pan: round on a short post, or square plate. */
function pan(put, x, y, z, shape, size) {
  put("#3b3f44", (m) => disc(m, x, z, 0.012, y - 0.01, y + 0.004, 16));
  if (shape === "square") {
    put("#e8eaeb", (m) => box(m, [x - size / 2 - 0.006, x + size / 2 + 0.006], [y, y + 0.008], [z - size / 2 - 0.006, z + size / 2 + 0.006], 0.012));
    put(STEEL, (m) => box(m, [x - size / 2, x + size / 2], [y + 0.008, y + 0.014], [z - size / 2, z + size / 2], 0.008));
  } else {
    put(STEEL, (m) => lathe(m, [[0, y], [size, y], [size, y + 0.006], [size * 0.96, y + 0.008], [0, y + 0.008]], { segments: 40, place: moveTo(x, 0, z) }));
  }
}

/** A balance base: flat at the back, display on a sloping front; returns its top height. */
function balanceBase(put, { w, d, back, front, colour, sides = null, screen = "lcd", z = 0 }) {
  const footH = sides ? 0.024 : 0.006;
  wedge(put, { z, w, d, back: back - footH + 0.006, front: front - footH + 0.006, crease: 0.62, colour, radius: 0.02, screen: screen === "lcd" ? 0.045 : false, screenColour: "#2f3438", foot: sides ?? "#2a2c2e", footH });
  return back + 0.006;
}

/** Analytical balance with a glass draft shield (LA, MA, MR, MX lines). */
function analytical(put, { colour = WHITE, sides = null, terminal = false, posts = DARK }) {
  const top = balanceBase(put, { w: 0.22, d: terminal ? 0.32 : 0.4, back: 0.085, front: 0.05, colour, sides, screen: terminal ? null : "lcd", z: terminal ? -0.04 : 0 });
  const z0 = -0.2;
  const z1 = terminal ? 0.04 : 0.05;
  put(LIGHT, (m) => box(m, [-0.11, 0.11], [top, 0.37], [z0 - 0.02, z0 + 0.008], 0.008));
  glassBox(put, [-0.1, 0.1], [top, 0.37], [z0 + 0.008, z1], { frame: LIGHT, posts });
  put(DARK, (m) => {
    [-0.1, 0.1].forEach((x) => box(m, [x - 0.008, x + 0.008], [0.24, 0.3], [z1 - 0.03, z1 - 0.012], 0.003));
    [-0.05, 0.05].forEach((x) => box(m, [x - 0.012, x + 0.012], [0.37, 0.38], [z1 - 0.02, z1], 0.003));
  });
  pan(put, 0, top + 0.014, -0.07, "round", 0.045);
  if (terminal) wedge(put, { z: 0.18, w: 0.22, d: 0.12, back: 0.05, front: 0.018, colour: WHITE, radius: 0.015, screen: 0.012, line: GREEN });
}

/** Precision balance without a shield: round or square pan. */
function precision(put, { shape, colour = WHITE, sides = null }) {
  const top = balanceBase(put, { w: 0.23, d: 0.32, back: 0.075, front: 0.045, colour, sides });
  pan(put, 0, top + 0.012, -0.04, shape, shape === "square" ? 0.19 : 0.085);
}

/** Microbalance: weighing module with a round draft shield in front, terminal on a cable. */
function microbalance(put) {
  cabinet(put, { at: [0.08, -0.06], w: 0.15, d: 0.26, h: 0.2, body: WHITE, radius: 0.025, legs: { h: 0.006, colour: "#2a2c2e", inset: 0.02 }, patches: [{ x: [-0.05, 0.05], y: [0.16, 0.19], colour: "glossBlack" }] });
  put(DARK, (m) => box(m, [0.155, 0.16], [0.02, 0.19], [-0.18, 0.06], 0.002));
  put(WHITE, (m) => box(m, [0.01, 0.15], [0, 0.03], [0.06, 0.18], 0.02));
  put({ ...MATERIALS.glass, alpha: 0.22 }, (m) => lathe(m, [[0.05, 0.03], [0.05, 0.11], [0.05, 0.11], [0, 0.112]], { segments: 36, place: moveTo(0.08, 0, 0.12) }));
  put(STEEL, (m) => disc(m, 0.08, 0.12, 0.02, 0.03, 0.04, 20));
  wedge(put, { x: -0.17, z: 0.1, w: 0.17, d: 0.11, back: 0.035, front: 0.014, colour: WHITE, radius: 0.012, screen: 0.012 });
  cable(put, "#d6d9db", [[-0.17, 0.02, 0.04], [-0.1, 0.02, -0.02], [0.0, 0.03, -0.1], [0.04, 0.05, -0.16]], 0.004);
}

/** XPR205DUE: tall glass shield on a base, weighing module to its right, terminal in front. */
function xprDue(put) {
  put(WHITE, (m) => box(m, [-0.15, 0.11], [0, 0.06], [-0.17, 0.12], 0.02));
  put(WHITE, (m) => box(m, [0.1, 0.21], [0, 0.27], [-0.17, 0.05], 0.02));
  put(LIGHT, (m) => frontPatch(m, [0.11, 0.2], [0.18, 0.25], 0.0505));
  glassBox(put, [-0.14, 0.1], [0.06, 0.42], [-0.16, 0.11], { frame: LIGHT, posts: DARK });
  put(STEEL, (m) => {
    [-0.07, 0.0, 0.07].forEach((x) => rod(m, [x - 0.03, 0.08, -0.04], [x + 0.03, 0.08, -0.04], 0.002, 6));
    [-0.08, 0.08].forEach((x) => rod(m, [x, 0.06, -0.04], [x, 0.12, -0.04], 0.003, 6));
    rod(m, [-0.08, 0.12, -0.04], [0.08, 0.12, -0.04], 0.003, 6);
  });
  wedge(put, { z: 0.22, w: 0.22, d: 0.12, back: 0.05, front: 0.018, colour: WHITE, radius: 0.015, screen: 0.012, line: GREEN });
}

// ---- pH and conductivity ---------------------------------------------------

/** Buffer sachets in front of a kit. */
function sachets(put, x, z, colours) {
  colours.forEach((c, i) => put(c, (m) => box(m, [x + i * 0.035, x + i * 0.035 + 0.03], [0, 0.004], [z, z + 0.05], 0.003)));
}

/** An electrode hanging from an arm, with its cable looping back. */
function electrode(put, x, y0, y1, z, colour = "#1d1f21") {
  put(colour, (m) => lathe(m, [[0, y0], [0.006, y0 + 0.005], [0.006, y1 - 0.06], [0.009, y1 - 0.055], [0.009, y1], [0, y1]], { segments: 14, place: moveTo(x, 0, z) }));
}

/** SevenDirect-style electrode stand: base plate with beaker holders, post and swing arm. */
function stand(put, x, z, { arm = 0.42, electrodes = 1 } = {}) {
  put(WHITE, (m) => {
    box(m, [x - 0.12, x + 0.12], [0, 0.012], [z - 0.06, z + 0.06], 0.02);
    box(m, [x - 0.015, x + 0.015], [0.012, arm], [z - 0.05, z - 0.02], 0.006);
    box(m, [x - 0.02, x + 0.02], [arm - 0.03, arm + 0.01], [z - 0.05, z + 0.08], 0.008);
    box(m, [x - 0.03, x + 0.03], [arm - 0.08, arm - 0.04], [z + 0.03, z + 0.08], 0.008);
  });
  put(WHITE, (m) => [-0.08, 0.08].forEach((dx) => lathe(m, [[0.022, 0.012], [0.022, 0.06], [0.02, 0.06], [0.02, 0.014]], { segments: 24, place: moveTo(x + dx, 0, z + 0.01) })));
  for (let i = 0; i < electrodes; i += 1) {
    const ex = x - 0.012 + i * 0.024;
    electrode(put, ex, 0.13, arm - 0.04, z + 0.055);
    cable(put, "#e3e5e6", [[ex, arm - 0.04, z + 0.055], [ex, arm + 0.06, z + 0.05], [ex + 0.02, arm + 0.1, z - 0.02], [ex + 0.03, arm + 0.04, z - 0.07]], 0.004);
  }
}

/** Touchscreen bench meter (SevenDirect, NineFocus). */
const touchMeter = (put, x, z) => wedge(put, { x, z, w: 0.17, d: 0.12, back: 0.045, front: 0.02, colour: WHITE, radius: 0.015, screen: 0.012, foot: "#c9ccd0" });

/** NineFocus module: an upright box beside the meter. */
function module(put, x, z) {
  cabinet(put, { at: [x, z], w: 0.13, d: 0.13, h: 0.19, body: WHITE, radius: 0.012, patches: [{ x: [-0.06, 0.06], y: [0.15, 0.17], colour: "#c9ccd0" }] });
  put(DARK, (m) => box(m, [x - 0.066, x + 0.066], [0.0, 0.012], [z - 0.066, z + 0.066], 0.012));
}

function sevenDirect(put, { electrodes = 1 } = {}) {
  stand(put, -0.08, 0, { electrodes });
  touchMeter(put, 0.16, 0.03);
  sachets(put, -0.24, 0.08, ["#e86aa6", "#7fc96b", "#5aa6e0", "#f2c230"]);
}

function nineFocus(put, { electrodes = 1 } = {}) {
  stand(put, -0.12, 0, { electrodes, arm: 0.46 });
  module(put, 0.14, -0.06);
  touchMeter(put, 0.12, 0.12);
  sachets(put, -0.28, 0.1, ["#e86aa6", "#7fc96b", "#5aa6e0", "#f2c230"]);
}

/** FiveEasy Plus: compact meter with an LCD, an electrode arm on a rod at the side. */
function fiveEasy(put, sachetColours) {
  wedge(put, { w: 0.2, d: 0.18, back: 0.07, front: 0.035, crease: 0.3, colour: WHITE, radius: 0.02, screen: 0.035, screenColour: "#a9b6a7", screenZ: [-0.02, 0.05], foot: "#c9ccd0" });
  put("#7fc96b", (m) => [-0.04, 0.0].forEach((x) => box(m, [x - 0.012, x + 0.012], [0.04, 0.046], [0.065, 0.075], 0.003)));
  put(STEEL, (m) => rod(m, [0.07, 0.07, -0.06], [0.07, 0.34, -0.06], 0.005, 10));
  put(WHITE, (m) => box(m, [0.05, 0.2], [0.3, 0.33], [-0.075, -0.045], 0.008));
  electrode(put, 0.18, 0.12, 0.3, -0.06);
  cable(put, "#9aa0a6", [[0.18, 0.3, -0.06], [0.2, 0.38, -0.07], [0.1, 0.4, -0.08], [0.02, 0.26, -0.09], [0.0, 0.07, -0.08]], 0.003);
  sachets(put, -0.2, 0.1, sachetColours);
}

// ---- Titrators -------------------------------------------------------------

/** Burette drive with its reagent bottle on top of a unit. */
function burette(put, x, y, z, { reagent = "#d8452f", h = 0.15, r = 0.028 } = {}) {
  put("#9aa0a6", (m) => disc(m, x, z, r + 0.012, y, y + 0.03, 28));
  put("glass", (m) => lathe(m, [[r, y + 0.03], [r, y + 0.03 + h], [r * 0.6, y + 0.04 + h], [r * 0.6, y + 0.05 + h]], { segments: 24, place: moveTo(x, 0, z) }));
  put({ ...MATERIALS.glass, color: [0.85, 0.1, 0.12], alpha: 0.75 }, (m) => lathe(m, [[0, y + 0.032], [r * 0.94, y + 0.032], [r * 0.94, y + 0.02 + h], [0, y + 0.02 + h]], { segments: 20, place: moveTo(x, 0, z) }));
  return y + 0.05 + h;
}

/** Titration stand: small base, rod, beaker with liquid, electrode. */
function titrationStand(put, x, z, liquid, { h = 0.09 } = {}) {
  put(WHITE, (m) => box(m, [x - 0.05, x + 0.05], [0, h], [z - 0.05, z + 0.06], 0.02));
  put(STEEL, (m) => rod(m, [x + 0.02, h, z - 0.04], [x + 0.02, 0.42, z - 0.04], 0.005, 10));
  put("#cfd3d6", (m) => box(m, [x - 0.04, x + 0.04], [0.26, 0.28], [z - 0.05, z + 0.03], 0.008));
  beaker(put, x, h, z, 0.035, 0.09, liquid, 0.65);
  electrode(put, x - 0.008, h + 0.02, 0.36, z - 0.005);
  return { top: 0.28, x, z };
}

function easyTitrator(put, liquid) {
  cabinet(put, { at: [-0.04, 0], w: 0.16, d: 0.2, h: 0.27, body: WHITE, radius: 0.025 });
  wedge(put, { x: -0.04, z: 0.13, w: 0.15, d: 0.07, back: 0.1, front: 0.05, colour: WHITE, radius: 0.012, screen: 0.012 });
  const top = burette(put, -0.07, 0.27, -0.03, { h: 0.14 });
  put("#9aa0a6", (m) => disc(m, 0.0, 0.03, 0.026, 0.27, 0.32, 24));
  put("#3aa36b", (m) => disc(m, 0.0, 0.03, 0.028, 0.3, 0.31, 24));
  const s = titrationStand(put, 0.16, 0.02, liquid);
  [0, 1, 2].forEach((i) => cable(put, RED_TUBE, [[-0.07 + i * 0.012, top, -0.03], [-0.04 + i * 0.01, top + 0.1, -0.02], [0.08, top + 0.04, 0.0], [s.x - 0.02 + i * 0.012, s.top + 0.04, s.z]], 0.004));
}

/** Excellence T5: wide body, tower with the titration head, bottles, separate terminal. */
function excellenceT5(put) {
  cabinet(put, { at: [-0.03, -0.02], w: 0.3, d: 0.28, h: 0.22, body: WHITE, radius: 0.04, patches: [{ x: [0.1, 0.14], y: [0.12, 0.2], colour: "#86c96f" }] });
  put(WHITE, (m) => box(m, [0.12, 0.2], [0.0, 0.34], [-0.1, 0.0], 0.02));
  put(WHITE, (m) => box(m, [0.1, 0.24], [0.3, 0.34], [-0.06, 0.08], 0.015));
  beaker(put, 0.18, 0.22, 0.06, 0.035, 0.08, "#3a7be0", 0.6);
  put("#cfd3d6", (m) => disc(m, 0.18, 0.06, 0.04, 0.21, 0.22, 24));
  electrode(put, 0.17, 0.24, 0.42, 0.055, "#f2f3f3");
  electrode(put, 0.195, 0.24, 0.4, 0.06);
  put("#e07a2c", (m) => lathe(m, [[0, 0.22], [0.025, 0.22], [0.025, 0.31], [0.012, 0.33], [0.012, 0.35], [0, 0.35]], { segments: 20, place: moveTo(-0.1, 0, -0.06) }));
  put("#c23a2a", (m) => lathe(m, [[0, 0.22], [0.02, 0.22], [0.02, 0.28], [0.01, 0.3], [0, 0.3]], { segments: 18, place: moveTo(-0.15, 0, -0.08) }));
  cable(put, RED_TUBE, [[-0.1, 0.35, -0.06], [-0.05, 0.5, -0.04], [0.1, 0.52, 0.0], [0.17, 0.42, 0.055]], 0.004);
  wedge(put, { x: -0.13, z: 0.2, w: 0.2, d: 0.12, back: 0.04, front: 0.016, colour: WHITE, radius: 0.015, screen: 0.012, line: GREEN });
}

/** Karl Fischer cell: glass vessel in a holder with electrodes in its lid. */
function kfCell(put, x, y, z, liquid = "#e8c86a") {
  put("#cfd3d6", (m) => disc(m, x, z, 0.045, y, y + 0.02, 28));
  put("glass", (m) => lathe(m, [[0, y + 0.02], [0.038, y + 0.02], [0.04, y + 0.03], [0.04, y + 0.11], [0.03, y + 0.12]], { segments: 28, place: moveTo(x, 0, z) }));
  put({ ...MATERIALS.glass, color: [0.9, 0.78, 0.4], alpha: 0.6 }, (m) => lathe(m, [[0, y + 0.022], [0.037, y + 0.022], [0.037, y + 0.07], [0, y + 0.07]], { segments: 22, place: moveTo(x, 0, z) }));
  put(liquid, (m) => disc(m, x, z, 0.032, y + 0.12, y + 0.135, 24));
  electrode(put, x - 0.012, y + 0.05, y + 0.22, z, "#f2f3f3");
  electrode(put, x + 0.014, y + 0.06, y + 0.2, z);
}

function evaV1(put) {
  cabinet(put, { at: [-0.1, 0], w: 0.2, d: 0.24, h: 0.24, body: WHITE, radius: 0.025 });
  cabinet(put, { at: [0.1, 0], w: 0.2, d: 0.24, h: 0.24, body: WHITE, radius: 0.025 });
  put(LIGHT, (m) => box(m, [-0.29, -0.2], [0.18, 0.2], [-0.08, 0.06], 0.008));
  const top = burette(put, -0.12, 0.24, 0.0, { h: 0.14, r: 0.03 });
  burette(put, -0.05, 0.24, -0.04, { h: 0.12, r: 0.02 });
  kfCell(put, 0.11, 0.24, 0.02);
  put("#8a8f94", (m) => disc(m, 0.17, -0.06, 0.02, 0.24, 0.42, 20));
  cable(put, RED_TUBE, [[-0.12, top, 0.0], [-0.08, top + 0.12, 0.0], [0.05, top + 0.08, 0.02], [0.1, 0.4, 0.02]], 0.005);
  cable(put, "#e9ebec", [[-0.05, 0.42, -0.04], [0.0, 0.55, -0.02], [0.08, 0.5, 0.0], [0.12, 0.42, 0.02]], 0.004);
  wedge(put, { x: 0.02, z: 0.2, w: 0.22, d: 0.12, back: 0.045, front: 0.016, colour: WHITE, radius: 0.015, screen: 0.012, line: GREEN });
}

function evaC1(put) {
  cabinet(put, { at: [0.04, -0.02], w: 0.16, d: 0.2, h: 0.22, body: WHITE, radius: 0.025 });
  put(LIGHT, (m) => box(m, [-0.02, 0.1], [0.22, 0.3], [-0.06, 0.02], 0.01));
  kfCell(put, 0.04, 0.3, -0.02, "#f2f3f3");
  cable(put, "#9aa0a6", [[0.03, 0.52, -0.02], [0.02, 0.62, -0.04], [-0.04, 0.56, -0.08], [-0.03, 0.2, -0.1]], 0.004);
  wedge(put, { x: -0.1, z: 0.16, w: 0.2, d: 0.11, back: 0.04, front: 0.016, colour: WHITE, radius: 0.015, screen: 0.012 });
}

// ---- Analysers with a terminal ---------------------------------------------

/** Density meter / refractometer housing with its terminal in front. */
function excellenceBox(put, kind) {
  const h = kind === "density" ? 0.3 : 0.25;
  cabinet(put, { at: [0, -0.04], w: 0.32, d: 0.3, h, body: WHITE, radius: 0.05, legs: { h: 0.008, colour: "#2a2c2e", inset: 0.03 } });
  put("#c9cdd1", (m) => box(m, [0.155, 0.162], [0.02, h - 0.01], [-0.17, 0.09], 0.003));
  if (kind === "density") {
    put("#3a3f44", (m) => lathe(m, [[0.06, 0], [0.06, 0.012], [0.045, 0.014], [0, 0.014]], { segments: 36, place: along([0.16, 0.17, -0.04], [1, 0, 0]) }));
    put("#d0d4d7", (m) => lathe(m, [[0.03, 0], [0.03, 0.02], [0, 0.022]], { segments: 24, place: along([0.165, 0.17, -0.04], [1, 0, 0]) }));
  } else {
    put("#a9adb1", (m) => disc(m, 0, -0.06, 0.1, h + 0.008, h + 0.04, 40));
    put("#8c9196", (m) => disc(m, 0, -0.06, 0.07, h + 0.04, h + 0.05, 36));
  }
  wedge(put, { z: 0.17, w: 0.3, d: 0.12, back: 0.05, front: 0.018, colour: WHITE, radius: 0.015, screen: 0.012, line: GREEN });
}

/** Halogen moisture analyser: base, heating hood with a round window, display or terminal. */
function moisture(put, { hood = WHITE, sides = "#9aa0a6", display = "front", glow = false }) {
  const front = display === "front";
  wedge(put, { z: front ? 0 : -0.04, w: 0.24, d: front ? 0.36 : 0.3, back: 0.07, front: 0.045, crease: 0.6, colour: WHITE, radius: 0.025, screen: front ? 0.02 : false, foot: "#2a2c2e" });
  const z0 = front ? -0.17 : -0.18;
  put(hood, (m) => box(m, [-0.11, 0.11], [0.076, 0.17], [z0, z0 + 0.2], 0.03));
  put(sides, (m) => [-0.112, 0.105].forEach((x) => box(m, [x, x + 0.007], [0.08, 0.165], [z0 + 0.01, z0 + 0.19], 0.002)));
  put("#2b2f33", (m) => disc(m, 0, z0 + 0.1, 0.045, 0.17, 0.174, 32));
  put("#e07a2c", (m) => disc(m, 0, z0 + 0.1, 0.01, 0.174, 0.177, 16));
  put("#2b2f33", (m) => frontPatch(m, [-0.03, 0.03], [0.1, 0.13], z0 + 0.2 + 0.001));
  if (glow) put({ color: [1, 0.45, 0.15], shine: 10, spec: 0.1 }, (m) => box(m, [-0.115, 0.115], [0.07, 0.078], [z0 - 0.004, z0 + 0.204], 0.03));
  if (!front) {
    wedge(put, { x: 0.22, z: 0.12, w: 0.2, d: 0.13, back: 0.04, front: 0.016, colour: WHITE, radius: 0.015, screen: 0.012 });
    cable(put, "#c9ccd0", [[0.2, 0.02, 0.05], [0.16, 0.02, -0.02], [0.13, 0.03, -0.1]], 0.004);
  }
}

/** Melting point system: base with a sloping touchscreen, round furnace on top. */
function meltingPoint(put) {
  wedge(put, { w: 0.25, d: 0.32, back: 0.14, front: 0.04, crease: 0.42, colour: WHITE, radius: 0.03, screen: 0.025, foot: "#2a2c2e" });
  put(STEEL, (m) => lathe(m, [[0.1, 0.146], [0.105, 0.15], [0.105, 0.23], [0.1, 0.235]], { segments: 48, place: moveTo(0, 0, -0.06) }));
  put("#23417a", (m) => lathe(m, [[0.105, 0.235], [0.108, 0.24], [0.108, 0.26], [0.09, 0.265], [0, 0.265]], { segments: 48, place: moveTo(0, 0, -0.06) }));
  put("#1a1c1e", (m) => disc(m, 0, -0.06, 0.04, 0.265, 0.268, 28));
}

/** Easy UV: spectrophotometer body with a sample lid, terminal on the front. */
function easyUv(put) {
  cabinet(put, { at: [0, -0.03], w: 0.32, d: 0.3, h: 0.17, body: WHITE, radius: 0.04, legs: { h: 0.008, colour: "#2a2c2e", inset: 0.03 } });
  put(WHITE, (m) => box(m, [-0.14, 0.14], [0.178, 0.21], [-0.17, -0.02], 0.03));
  put(WHITE, (m) => box(m, [-0.1, 0.06], [0.21, 0.23], [-0.15, -0.06], 0.015));
  put("#b9bec2", (m) => frontPatch(m, [-0.15, 0.15], [0.14, 0.16], 0.1205));
  put(WHITE, (m) => box(m, [-0.12, 0.05], [0.0, 0.13], [0.1, 0.16], 0.02));
  put("glossBlack", (m) => frontPatch(m, [-0.11, 0.04], [0.015, 0.115], 0.1605));
}

// ---- Handhelds -------------------------------------------------------------

function densito(put) {
  put(STEEL, (m) => rod(m, [0, 0.0, 0], [0, 0.11, 0], 0.003, 8));
  put("#e9ebec", (m) => lathe(m, [[0.004, 0.1], [0.012, 0.12], [0.016, 0.16], [0, 0.16]], { segments: 16 }));
  put(WHITE, (m) => box(m, [-0.022, 0.022], [0.16, 0.36], [-0.012, 0.02], 0.012));
  put("#23417a", (m) => box(m, [-0.024, 0.024], [0.17, 0.4], [-0.024, -0.008], 0.012));
  put(WHITE, (m) => box(m, [-0.026, 0.026], [0.33, 0.42], [-0.012, 0.03], 0.014));
  put("glossBlack", (m) => frontPatch(m, [-0.018, 0.018], [0.36, 0.41], 0.0305));
  put("#8fd16f", (m) => lathe(m, [[0.008, 0], [0.008, 0.004], [0, 0.005]], { segments: 14, place: along([0, 0.3, 0.02], [0, 0, 1]) }));
}

function myBrix(put) {
  put(WHITE, (m) => box(m, [-0.04, 0.04], [0, 0.17], [-0.008, 0.022], 0.018));
  put("#23417a", (m) => box(m, [-0.041, 0.041], [0.004, 0.166], [-0.022, -0.006], 0.018));
  put("#8c9196", (m) => lathe(m, [[0.026, 0], [0.026, 0.004], [0.016, 0.006], [0, 0.006]], { segments: 28, place: along([0, 0.13, 0.022], [0, 0, 1]) }));
  put("#2b2f33", (m) => lathe(m, [[0.012, 0.004], [0, 0.007]], { segments: 20, place: along([0, 0.13, 0.022], [0, 0, 1]) }));
  put("glossBlack", (m) => frontPatch(m, [-0.025, 0.025], [0.06, 0.09], 0.0225));
  put("#2b2f33", (m) => [-0.015, 0.015].forEach((x) => lathe(m, [[0.007, 0], [0.007, 0.003], [0, 0.004]], { segments: 14, place: along([x, 0.035, 0.022], [0, 0, 1]) })));
}

// ---- The range -------------------------------------------------------------

const BUILDERS = {
  analyticalLA: (put) => analytical(put, {}),
  analyticalMA: (put) => analytical(put, { sides: DARK }),
  analyticalMR: (put) => analytical(put, { colour: "#5a5f65" }),
  analyticalMX: (put) => analytical(put, { sides: DARK, terminal: true }),
  micro: microbalance,
  xprDue,
  sevenDirect: (put) => sevenDirect(put),
  sevenDirectDual: (put) => sevenDirect(put, { electrodes: 2 }),
  nineFocus: (put) => nineFocus(put),
  nineFocusDual: (put) => nineFocus(put, { electrodes: 2 }),
  fiveEasyCond: (put) => fiveEasy(put, ["#f29a3a", "#86c96f"]),
  fiveEasyPh: (put) => fiveEasy(put, ["#e86aa6", "#f2c230", "#5aa6e0", "#86c96f"]),
  evaC1,
  evaV1,
  density: (put) => excellenceBox(put, "density"),
  refractometer: (put) => excellenceBox(put, "refractometer"),
  moistureHC: (put) => moisture(put, { hood: "#f4f5f5", sides: "#8c9196" }),
  moistureHE: (put) => moisture(put, { hood: "#f4f5f5", sides: "#c9ccd0", glow: true }),
  moistureHS: (put) => moisture(put, { hood: "#f4f5f5", sides: "#6a7076", display: "terminal" }),
  densito,
  myBrix,
  meltingPoint,
  precisionRound: (put) => precision(put, { shape: "round" }),
  precisionSquare: (put) => precision(put, { shape: "square", sides: DARK }),
  easyUv,
  easyKf: (put) => easyTitrator(put, "#e8c86a"),
  easyPh: (put) => easyTitrator(put, "#3aa7d8"),
  easyPro: (put) => easyTitrator(put, "#f4a23a"),
  t5: excellenceT5,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.analyticalLA)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}

