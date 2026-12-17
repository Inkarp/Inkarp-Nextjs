// Bruker Optics range, drawn from the product photos: FT-IR / FT-NIR
// spectrometer housings with their blue and navy panels, process analysers,
// the gas analyser rack unit, FT-IR and Raman microscopes, the TG-FTIR
// coupling and the BRAVO handheld. Screens left blank; no lettering.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, rod } from "./kit";

const WHITE = "#eef0f2";
const LIGHT = "#dde2e8";
const BLUE = "#7fa6d6";
const NAVY = "#2a3b66";
const GREY = "#b9bec4";
const BLACK = "#1e2022";

/** A tablet on a short arm. */
function tablet(put, x, y, z, w = 0.22, tilt = 0.25) {
  put(GREY, (m) => rod(m, [x, y - 0.08, z - 0.02], [x, y, z - 0.02], 0.01, 10));
  put(BLACK, (m) => box(m, [x - w / 2, x + w / 2], [y, y + w * 0.66], [z - 0.02 - tilt * 0.05, z - 0.005], 0.01));
  put("glossBlack", (m) => frontPatch(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [y + 0.01, y + w * 0.66 - 0.01], z - 0.004));
}

/** A spectrometer bench: white housing with a coloured front panel and a raised lid. */
function bench(put, { w, d, h, at = [0, 0], panel = BLUE, panelX = [-0.12, 0.12], lid = true, body = WHITE }) {
  cabinet(put, { at, w, d, h, body, radius: 0.04, legs: { h: 0.01, colour: GREY, inset: 0.05 }, patches: [{ x: panelX, y: [0.02, h - 0.02], colour: panel, z: 0.004 }] });
  if (lid) put(LIGHT, (m) => box(m, [at[0] - w / 2 + 0.03, at[0] + w / 2 - 0.03], [h + 0.01, h + 0.04], [at[1] - d / 2 + 0.03, at[1] + d / 2 - 0.05], 0.04));
  return h + (lid ? 0.05 : 0.01);
}

function alpha(put) {
  const top = bench(put, { w: 0.26, d: 0.3, h: 0.13, panel: BLUE, panelX: [-0.12, 0.02] });
  put(GREY, (m) => box(m, [-0.04, 0.06], [top - 0.02, top + 0.02], [-0.05, 0.05], 0.01));
  put("steel", (m) => disc(m, 0.01, 0.0, 0.025, top + 0.02, top + 0.12, 20));
  put(GREY, (m) => box(m, [0.0, 0.03], [top + 0.12, top + 0.15], [-0.02, 0.02], 0.005));
  tablet(put, 0.06, top + 0.1, -0.1, 0.24);
}

function beam(put) {
  cabinet(put, { w: 0.42, d: 0.34, h: 0.18, body: WHITE, radius: 0.05, legs: { h: 0.01, colour: GREY, inset: 0.05 }, patches: [{ x: [-0.2, -0.1], y: [0.02, 0.16], colour: NAVY }] });
  put("#2a2d30", (m) => disc(m, -0.04, 0.0, 0.08, 0.008, 0.011, 36));
}

function bravo(put) {
  put("#3a3e44", (m) => box(m, [-0.045, 0.045], [0, 0.2], [-0.02, 0.02], 0.02));
  put("glossBlack", (m) => frontPatch(m, [-0.035, 0.035], [0.05, 0.17], 0.0205));
  put("#ef4b4b", (m) => frontPatch(m, [-0.02, 0.02], [0.02, 0.035], 0.0206));
  put("#2a2d30", (m) => box(m, [0.01, 0.04], [0.2, 0.25], [-0.015, 0.015], 0.01));
}

function invenio(put) {
  const top = bench(put, { w: 0.62, d: 0.42, h: 0.18, panel: BLUE, panelX: [-0.1, 0.16] });
  tablet(put, 0.22, top + 0.05, -0.12, 0.2);
}

function vertex(put) {
  const top = bench(put, { w: 0.8, d: 0.55, h: 0.2, panel: BLUE, panelX: [-0.08, 0.14], body: "#e6e9ec" });
  put(LIGHT, (m) => box(m, [-0.08, 0.14], [top - 0.04, top + 0.01], [-0.2, 0.2], 0.02));
}

/** FT-IR microscope tower (LUMOS II): tall housing, arm with a blue ring objective, stage below. */
function lumos(put, x = 0) {
  cabinet(put, { at: [x, -0.08], w: 0.3, d: 0.24, h: 0.66, body: WHITE, radius: 0.05, legs: { h: 0.01, colour: GREY, inset: 0.04 } });
  put(WHITE, (m) => box(m, [x - 0.14, x + 0.14], [0.36, 0.62], [0.04, 0.16], 0.05));
  put(WHITE, (m) => box(m, [x - 0.15, x + 0.15], [0.01, 0.16], [0.04, 0.18], 0.04));
  put(BLUE, (m) => disc(m, x, 0.11, 0.05, 0.3, 0.34, 32));
  put("#3a3d40", (m) => disc(m, x, 0.11, 0.03, 0.26, 0.3, 24));
  put(BLACK, (m) => box(m, [x - 0.12, x + 0.12], [0.17, 0.19], [0.02, 0.18], 0.008));
}

/** Upright FT-IR / Raman microscope next to a spectrometer (HYPERION II). */
function hyperion(put) {
  bench(put, { at: [-0.3, 0], w: 0.5, d: 0.42, h: 0.2, panel: BLUE, panelX: [-0.2, -0.05] });
  cabinet(put, { at: [0.22, 0], w: 0.3, d: 0.42, h: 0.08, body: WHITE, radius: 0.03, legs: { h: 0.01, colour: GREY, inset: 0.04 } });
  put(WHITE, (m) => box(m, [0.17, 0.27], [0.09, 0.5], [-0.2, -0.1], 0.02));
  put(WHITE, (m) => box(m, [0.15, 0.29], [0.42, 0.52], [-0.2, 0.06], 0.02));
  put(BLACK, (m) => box(m, [0.12, 0.32], [0.2, 0.22], [-0.06, 0.12], 0.008));
  put("steel", (m) => disc(m, 0.22, 0.02, 0.04, 0.36, 0.42, 24));
  [-1, 1].forEach((s) => put(BLACK, (m) => lathe(m, [[0.016, 0], [0.016, 0.07], [0.02, 0.09], [0, 0.09]], { segments: 16, place: along([0.22 + s * 0.025, 0.52, 0.04], [0, 0.6, 0.8]) })));
  put(LIGHT, (m) => box(m, [-0.06, 0.1], [0.08, 0.56], [-0.2, -0.08], 0.02));
}

function processBox(put, { w = 0.5, d = 0.38, h = 0.32, body = "#d7dbe0", panel = NAVY, panelX = [-0.02, 0.22], ports = 6, rows = 2 }) {
  cabinet(put, { w, d, h, body, radius: 0.02, legs: { h: 0.01, colour: GREY, inset: 0.05 }, panels: [{ x: panelX, y: [0.04, h - 0.06], colour: panel, t: 0.01 }] });
  const xs = range(panelX[0] + 0.03, panelX[1] - 0.03, ports);
  range(0.1, h - 0.14, rows).forEach((y) => put(BLACK, (m) => xs.forEach((x) => lathe(m, [[0.009, 0], [0.009, 0.03], [0, 0.03]], { segments: 12, place: along([x, y + 0.01, d / 2 + 0.02], [0, 0, 1]) }))));
}

function matrixMF(put) {
  processBox(put, { w: 0.52, d: 0.46, h: 0.34, body: "#9aa3ad", panelX: [0.02, 0.24], rows: 1 });
  put("#7d8690", (m) => box(m, [-0.24, 0.2], [0.35, 0.37], [-0.2, 0.2], 0.01));
  put("#2a2d30", (m) => box(m, [-0.05, 0.08], [0.37, 0.375], [-0.08, 0.04], 0.004));
}

function mobileIr(put) {
  cabinet(put, { w: 0.3, d: 0.3, h: 0.1, body: "#9aa0a6", radius: 0.03, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, patches: [{ x: [-0.14, 0.14], y: [0.0, 0.02], colour: "#4a4e53" }] });
  put("#6a7076", (m) => box(m, [-0.13, 0.13], [0.115, 0.13], [-0.13, 0.13], 0.02));
  put(BLACK, (m) => box(m, [-0.02, 0.02], [0.13, 0.3], [-0.1, -0.06], 0.008));
  put(BLACK, (m) => box(m, [-0.02, 0.02], [0.27, 0.3], [-0.1, 0.06], 0.008));
  put("steel", (m) => rod(m, [0, 0.27, 0.04], [0, 0.18, 0.04], 0.008, 10));
}

function mpa(put) {
  cabinet(put, { w: 0.5, d: 0.44, h: 0.3, body: "#d6dade", radius: 0.04, legs: { h: 0.01, colour: GREY, inset: 0.05 }, patches: [{ x: [-0.24, -0.08], y: [0.04, 0.28], colour: NAVY }] });
  put("#e8ebee", (m) => disc(m, -0.04, -0.02, 0.15, 0.31, 0.32, 40));
  put(BLACK, (m) => disc(m, -0.04, -0.02, 0.04, 0.32, 0.42, 24));
  put(BLACK, (m) => box(m, [-0.06, 0.1], [0.42, 0.46], [-0.04, 0.0], 0.01));
  cable(put, BLACK, [[0.1, 0.44, -0.02], [0.2, 0.46, 0.0], [0.27, 0.38, 0.05], [0.27, 0.2, 0.1]], 0.012);
  put(BLACK, (m) => [0.2, 0.3].forEach((x) => box(m, [x - 0.018, x + 0.018], [0.08, 0.2], [0.2, 0.24], 0.01)));
}

function omega5(put) {
  cabinet(put, { w: 0.48, d: 0.42, h: 0.2, body: "#c3c8cd", radius: 0.006, legs: { h: 0.006, colour: BLACK, inset: 0.03 }, grilles: [{ x: [0.08, 0.18], y: [0.04, 0.17], n: 8, colour: "#7d8287" }] });
  put("#d5d9dc", (m) => frontPatch(m, [-0.24, 0.24], [0.006, 0.206], 0.2105));
  put("steel", (m) => [-0.23, 0.23].forEach((x) => box(m, [x - 0.008, x + 0.008], [0.04, 0.18], [0.212, 0.24], 0.004)));
  put("glossBlack", (m) => [-0.15, -0.08].forEach((x) => frontPatch(m, [x - 0.025, x + 0.025], [0.12, 0.17], 0.2115)));
  put("#3a3d40", (m) => box(m, [-0.03, 0.0], [0.05, 0.17], [0.211, 0.216], 0.003));
}

function ramanwalk(put) {
  cabinet(put, { w: 0.6, d: 0.55, h: 1.1, body: WHITE, radius: 0.03, legs: { h: 0.02, colour: GREY, inset: 0.05 } });
  put(BLACK, (m) => box(m, [-0.18, 0.31], [0.5, 0.8], [-0.2, 0.285], 0.02));
  put("#d7dbe0", (m) => frontPatch(m, [-0.3, -0.2], [0.05, 1.05], 0.2755));
}

function senterra(put) {
  put(BLACK, (m) => disc(m, 0, 0, 0.32, 0, 0.03, 48));
  put(WHITE, (m) => lathe(m, [[0.3, 0.03], [0.3, 0.32], [0.28, 0.36], [0.26, 0.36]], { segments: 48, from: Math.PI * 0.75, to: Math.PI * 2.25 }));
  put(WHITE, (m) => box(m, [-0.08, 0.08], [0.03, 0.42], [-0.28, -0.12], 0.02));
  put(LIGHT, (m) => box(m, [-0.2, 0.2], [0.36, 0.44], [-0.28, 0.04], 0.03));
  put(BLACK, (m) => box(m, [-0.12, 0.12], [0.14, 0.16], [-0.08, 0.12], 0.008));
  put("steel", (m) => disc(m, 0, 0.02, 0.04, 0.26, 0.36, 24));
  put(BLACK, (m) => disc(m, 0.06, -0.1, 0.03, 0.44, 0.5, 20));
}

function tango(put) {
  cabinet(put, { w: 0.42, d: 0.42, h: 0.22, body: WHITE, radius: 0.04, legs: { h: 0.01, colour: GREY, inset: 0.05 }, patches: [{ x: [-0.1, 0.1], y: [0.0, 0.22], colour: NAVY, z: 0.004 }] });
  put("#d7dbe0", (m) => box(m, [-0.2, 0.2], [0.23, 0.26], [-0.2, 0.2], 0.04));
  put("#9aa3ad", (m) => disc(m, 0, 0.04, 0.08, 0.26, 0.27, 36));
  put("glass", (m) => disc(m, 0, 0.04, 0.04, 0.27, 0.272, 24));
  tablet(put, 0, 0.36, -0.12, 0.32);
}

function tgFtir(put) {
  bench(put, { at: [-0.22, 0], w: 0.5, d: 0.36, h: 0.16, panel: BLUE, panelX: [-0.15, 0.02] });
  cabinet(put, { at: [0.25, -0.02], w: 0.2, d: 0.26, h: 0.22, body: WHITE, radius: 0.02, legs: { h: 0.01, colour: GREY, inset: 0.03 }, patches: [{ x: [-0.06, 0.04], y: [0.06, 0.18], colour: "glossBlack" }] });
  put("steel", (m) => disc(m, 0.25, -0.02, 0.04, 0.23, 0.34, 24));
  put(BLACK, (m) => disc(m, 0.25, -0.02, 0.03, 0.34, 0.46, 20));
  cable(put, "#3a3d40", [[0.25, 0.42, -0.02], [0.12, 0.56, -0.04], [-0.05, 0.5, -0.06], [-0.08, 0.2, -0.06]], 0.014, 10);
}

const BUILDERS = {
  alpha,
  beam,
  bravo,
  hyperion,
  invenio,
  lumos: (put) => lumos(put),
  matrixF: (put) => processBox(put, {}),
  matrixMF,
  mobileIr,
  mpa,
  omega5,
  ramanwalk,
  senterra,
  tango,
  tgFtir,
  vertex,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.invenio)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}

