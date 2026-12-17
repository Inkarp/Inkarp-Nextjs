// PolyScience temperature control, drawn from the product photos: the
// benchtop chillers (three sizes, louvred grey cabinets with a fill port
// on top), the DuraChill portable chiller with its perforated front, the
// digital water bath with its raised clear lid, the heated and the
// refrigerated circulating baths with their controller heads, and the
// 17 L viscosity bath in its clear jar. Sample bottles are left out. No
// lettering, logos or readings.

import { bath, cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, placed, pose } from "./kit";

const GREY = "#5d6267";
const DARK = "#2b2e31";
const WATER = { color: [0.55, 0.75, 0.86], shine: 90, spec: 0.7, alpha: 0.4, glass: true };

/** The controller head: dark housing, screen, keys. */
function head(put, x, y, z, { w = 0.13, h = 0.14, d = 0.1 } = {}) {
  put(DARK, (m) => box(m, [x - w / 2, x + w / 2], [y, y + h], [z - d / 2, z + d / 2], 0.015));
  put("#3c4045", (m) => frontPatch(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [y + 0.01, y + h - 0.01], z + d / 2 + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.03], [y + h * 0.45, y + h - 0.02], z + d / 2 + 0.002));
  range(x - w / 2 + 0.025, x + w / 2 - 0.035, 3).forEach((kx) => put("#c9ccd0", (m) => lathe(m, [[0.006, 0], [0.006, 0.003], [0, 0.004]], { segments: 12, place: along([kx, y + h * 0.25, z + d / 2], [0, 0, 1]) })));
}

/** Louvres: horizontal slats across a face. */
function louvres(put, [x0, x1], [y0, y1], z, n, colour = "#43474c") {
  put(colour, (m) => range(y0, y1, n).forEach((y) => box(m, [x0, x1], [y, y + (y1 - y0) / n / 2.2], [z, z + 0.006], 0.002)));
}

function chiller(put, x, z, s) {
  const w = 0.26 * s;
  const d = 0.38 * s;
  const h = 0.42 * s;
  const c = cabinet(put, { w, d, h, at: [x, z], body: GREY, radius: 0.015, legs: { h: 0.012, colour: "#1c1d1f", inset: 0.03 } });
  put("#3c4045", (m) => frontPatch(m, [x - w / 2 + 0.015, x + w / 2 - 0.015], [c.lift + h * 0.72, c.lift + h * 0.92], c.front + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [x - w / 2 + 0.03, x - 0.01], [c.lift + h * 0.8, c.lift + h * 0.88], c.front + 0.002));
  louvres(put, [x - w / 2 + 0.015, x + w / 2 - 0.015], [c.lift + 0.03, c.lift + h * 0.68], c.front, 12);
  [-1, 1].forEach((side) => put("#43474c", (m) => range(c.lift + 0.05, c.lift + h * 0.85, 10).forEach((y) => box(m, side < 0 ? [x - w / 2 - 0.006, x - w / 2] : [x + w / 2, x + w / 2 + 0.006], [y, y + h / 30], [z - d / 2 + 0.03, z + d / 2 - 0.03], 0.002))));
  put("#2a2c2f", (m) => disc(m, x, z - d * 0.1, 0.045 * s, c.top, c.top + 0.004, 28));
}

function benchtop(put) {
  chiller(put, -0.17, -0.12, 1.0);
  chiller(put, 0.17, -0.18, 1.15);
  chiller(put, 0.0, 0.2, 0.9);
}

function durachill(put) {
  const c = cabinet(put, { w: 0.44, d: 0.5, h: 0.5, body: "#eceeef", radius: 0.02, legs: { h: 0.012, colour: "#1c1d1f", inset: 0.04 } });
  put("#c9ccd0", (m) => frontPatch(m, [-0.2, 0.2], [0.05, 0.37], c.front + 0.0015));
  put("#7a8086", (m) => range(-0.19, 0.19, 18).forEach((x) => range(0.06, 0.36, 14).forEach((y) => frontPatch(m, [x - 0.005, x + 0.005], [y - 0.005, y + 0.005], c.front + 0.002))));
  put("#dfe2e4", (m) => box(m, [-0.22, 0.22], [0.39, 0.51], [0.18, 0.26], 0.015));
  put("glossBlack", (m) => frontPatch(m, [-0.03, 0.08], [0.42, 0.49], 0.2615));
  put("#d0d3d6", (m) => lathe(m, [[0.03, 0], [0.03, 0.015], [0.025, 0.02], [0, 0.021]], { segments: 24, place: along([0.15, 0.455, 0.26], [0, 0, 1]) }));
  put("#2a2c2f", (m) => box(m, [-0.02, 0.06], [0.37, 0.39], [0.25, 0.27], 0.006));
}

function waterBath(put) {
  const c = bath(put, { w: 0.4, d: 0.3, h: 0.17, body: "#8d939a", radius: 0.012, rim: 0.025, water: true, plinth: { colour: "#2a2c2f", h: 0.012 } });
  put("steel", (m) => box(m, [-0.2, 0.2], [c.top - 0.01, c.top], [-0.15, 0.15], 0.012));
  put(DARK, (m) => box(m, [0.08, 0.18], [0.02, 0.15], [0.15, 0.17], 0.012));
  put("glossBlack", (m) => frontPatch(m, [0.09, 0.17], [0.09, 0.14], 0.1715));
  put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => placed(m, pose({ y: c.top, z: -0.15, tiltX: -1.8 }), (mm) => box(mm, [-0.18, 0.18], [0, 0.09], [0, 0.29], 0.04)));
}

function heated(put) {
  const c = bath(put, { w: 0.44, d: 0.36, h: 0.22, body: "#4a4e53", radius: 0.012, rim: 0.03, water: true, plinth: { colour: "#1c1d1f", h: 0.015 }, legs: { h: 0.012, colour: "#1c1d1f", inset: 0.04 } });
  put("steel", (m) => box(m, [-0.22, 0.22], [c.top - 0.012, c.top], [-0.18, 0.18], 0.01));
  put("#3a3e42", (m) => box(m, [-0.21, 0.21], [c.lift + 0.02, c.top - 0.02], [0.18, 0.186], 0.004));
  put("#2a2c2f", (m) => box(m, [-0.03, 0.03], [c.top - 0.06, c.top - 0.045], [0.186, 0.2], 0.004));
  head(put, -0.08, c.top, -0.12);
  put("#9aa0a6", (m) => box(m, [0.19, 0.204], [c.top, c.top + 0.3], [-0.17, 0.07], 0.004));
}

function refrigerated(put) {
  const c = cabinet(put, { w: 0.6, d: 0.5, h: 0.24, body: "#7a8086", radius: 0.015, legs: { h: 0.014, colour: "#1c1d1f", inset: 0.05 } });
  put(DARK, (m) => box(m, [-0.3, 0.3], [c.top - 0.02, c.top + 0.004], [-0.25, 0.25], 0.015));
  put("#2a2c2f", (m) => frontPatch(m, [-0.28, -0.04], [0.04, 0.2], c.front + 0.0015));
  louvres(put, [-0.28, -0.04], [0.05, 0.19], c.front, 10, "#3c4045");
  [[0.22, 0.06], [0.26, 0.06]].forEach(([x, y]) => put("steel", (m) => lathe(m, [[0.012, 0], [0.012, 0.015], [0, 0.016]], { segments: 16, place: along([x, y, c.front], [0, 0, 1]) })));
  head(put, -0.12, c.top, -0.14, { w: 0.14, h: 0.16 });
  put("#2a2c2f", (m) => {
    [0.02, 0.14].forEach((x) => box(m, [x - 0.008, x + 0.008], [c.top, c.top + 0.06], [-0.13, -0.11], 0.004));
    box(m, [0.012, 0.148], [c.top + 0.05, c.top + 0.064], [-0.13, -0.11], 0.006);
  });
}

function viscosity(put) {
  put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => lathe(m, [[0, 0], [0.16, 0], [0.165, 0.01], [0.165, 0.36]], { segments: 48 }));
  put(WATER, (m) => disc(m, 0, 0, 0.155, 0.012, 0.3, 48));
  put("steel", (m) => lathe(m, [[0.12, 0.04], [0.12, 0.05]], { segments: 40 }));
  put(DARK, (m) => disc(m, 0, 0, 0.18, 0.36, 0.38, 48));
  put("#0e0f10", (m) => range(0, 5, 6).forEach((i) => {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    disc(m, Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0.022, 0.38, 0.382, 18);
  }));
  put("steel", (m) => range(0, 5, 6).forEach((i) => {
    const a = (i / 6) * Math.PI * 2 + 0.5;
    disc(m, Math.cos(a) * 0.155, Math.sin(a) * 0.155, 0.008, 0.38, 0.4, 10);
  }));
  put(DARK, (m) => box(m, [-0.05, 0.05], [0.12, 0.36], [-0.05, 0.05], 0.01));
  head(put, 0, 0.38, 0, { w: 0.11, h: 0.2, d: 0.08 });
  put(DARK, (m) => disc(m, 0, -0.02, 0.03, 0.38, 0.42, 20));
  put("#2a2c2f", (m) => disc(m, 0, 0, 0.09, 0.16, 0.18, 24));
  put("#2a2c2f", (m) => lathe(m, [[0.06, 0.02], [0.06, 0.03]], { segments: 30 }));
}

const BUILDERS = { benchtop, durachill, heated, refrigerated, viscosity, waterBath };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.benchtop)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
