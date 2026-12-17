// Labomatic, drawn from the product photos: the industrial liquid
// chromatography system (steel rack of pump modules round a tall column,
// fraction collector beside it) and the liquid handler (bed plate with
// vial racks under its blue-framed gantry and needle head). The PC screen
// is left out. No lettering, logos or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS } from "./kit";

const BLUE = "#2f8fd6";
const STEEL = "steel";
const DARK = "#2a2c2f";

function pumpModule(put, x, y, z) {
  put("#e6e8ea", (m) => box(m, [x - 0.09, x + 0.09], [y, y + 0.14], [z - 0.02, z], 0.006));
  put(DARK, (m) => [-0.045, 0.045].forEach((dx) => lathe(m, [[0.032, 0], [0.032, 0.03], [0.026, 0.035], [0, 0.035]], { segments: 22, place: along([x + dx, y + 0.07, z], [0, 0, 1]) })));
  put(STEEL, (m) => [-0.045, 0.045].forEach((dx) => lathe(m, [[0.014, 0.035], [0.014, 0.045], [0, 0.046]], { segments: 14, place: along([x + dx, y + 0.07, z], [0, 0, 1]) })));
}

function industrial(put) {
  const c = cabinet(put, { w: 0.6, d: 0.5, h: 1.1, body: "#c9cdd1", radius: 0.01, legs: { h: 0.04, colour: DARK, inset: 0.04 } });
  put("#3a6fd0", (m) => frontPatch(m, [-0.29, 0.29], [1.02, 1.1], c.front + 0.0015));
  put("#dfe2e4", (m) => frontPatch(m, [-0.28, 0.28], [0.06, 1.0], c.front + 0.0015));
  [-0.18, 0.18].forEach((x) => range(0.2, 0.8, 4).forEach((y) => pumpModule(put, x, y, c.front + 0.02)));
  put(STEEL, (m) => lathe(m, [[0, 0.12], [0.05, 0.12], [0.05, 0.98], [0, 0.98]], { segments: 30, place: (p, n) => [[p[0], p[1], p[2] + c.front + 0.07], n] }));
  put(STEEL, (m) => [0.12, 0.96].forEach((y) => disc(m, 0, c.front + 0.07, 0.07, y, y + 0.03, 30)));
  put(STEEL, (m) => range(0, 3, 4).forEach((i) => {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    disc(m, Math.cos(a) * 0.06, c.front + 0.07 + Math.sin(a) * 0.06, 0.005, 0.12, 0.99, 8);
  }));
  const f = cabinet(put, { w: 0.4, d: 0.4, h: 0.28, at: [0.56, 0.08], body: "#dfe2e4", radius: 0.01 });
  put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => box(m, [0.37, 0.75], [f.top, f.top + 0.2], [-0.11, 0.27], 0.01));
  put("#f4f6f8", (m) => range(0.41, 0.71, 7).forEach((x) => range(-0.06, 0.22, 5).forEach((z) => disc(m, x, z, 0.014, f.top, f.top + 0.16, 10))));
  put(DARK, (m) => box(m, [0.4, 0.5], [0.12, 0.22], [f.front, f.front + 0.012], 0.006));
  cable(put, "#cfd3d6", [[0.2, 0.9, c.front + 0.02], [0.32, 0.7, 0.3], [0.45, 0.52, 0.2], [0.5, f.top + 0.2, 0.1]], 0.005);
}

function liquidHandling(put) {
  put(DARK, (m) => box(m, [-0.42, 0.42], [0, 0.02], [-0.26, 0.26], 0.01));
  put("#eef0f2", (m) => box(m, [-0.4, 0.4], [0.02, 0.05], [-0.24, 0.24], 0.01));
  put(STEEL, (m) => box(m, [-0.38, 0.38], [0.05, 0.42], [-0.24, -0.2], 0.006));
  put(BLUE, (m) => [-1, 1].forEach((s) => box(m, [s * 0.39 - 0.03, s * 0.39 + 0.03].sort((a, b) => a - b), [0.05, 0.44], [-0.26, 0.04], 0.012)));
  put(BLUE, (m) => box(m, [-0.42, 0.42], [0.36, 0.42], [-0.06, 0.02], 0.01));
  put(DARK, (m) => box(m, [-0.36, 0.36], [0.37, 0.41], [0.02, 0.025], 0.004));
  put("#d9dcdf", (m) => [-0.2, 0.0, 0.2].forEach((x) => box(m, [x - 0.09, x + 0.09], [0.05, 0.08], [-0.12, 0.2], 0.006)));
  put({ ...MATERIALS.glass, color: [0.9, 0.95, 1], alpha: 0.5 }, (m) => [-0.2, 0.0, 0.2].forEach((x) => range(x - 0.06, x + 0.06, 4).forEach((vx) => range(-0.09, 0.17, 6).forEach((vz) => disc(m, vx, vz, 0.013, 0.08, 0.14, 10)))));
  put("#c9ccd0", (m) => box(m, [-0.28, -0.2], [0.18, 0.46], [0.02, 0.08], 0.008));
  put(STEEL, (m) => disc(m, -0.24, 0.05, 0.004, 0.1, 0.18, 8));
  put(DARK, (m) => box(m, [-0.27, -0.21], [0.4, 0.5], [0.03, 0.07], 0.006));
  cable(put, "#e6e8ea", [[-0.24, 0.5, 0.05], [-0.2, 0.62, 0.0], [0.0, 0.64, -0.1], [0.2, 0.5, -0.2], [0.3, 0.44, -0.22]], 0.004);
}

const BUILDERS = { industrial, liquidHandling };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.industrial)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
