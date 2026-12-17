// RotaChrom centrifugal partition chromatography, drawn from the product
// photos: the rotor cabinets (white, door open on the rotor with its ring
// of cells), the valve panel of the Continuous CPC, the control column of
// the GMP rCPC, the column frames of the iCPC Industrial, and the CPC
// Modeler bench (fraction collector, pump stack, CPC unit). The PC
// monitor and solvent bottles are left out. No lettering or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, placed, pose, TAU } from "./kit";

const WHITE = "#eef0f1";
const STEEL = "steel";

/** A rotor cabinet centred at (x, z), door open on the right, the rotor facing out. */
function rotorCabinet(put, x, z, { w = 0.5, d = 0.5, h = 0.6, lift = 0 } = {}) {
  const c = cabinet(put, { w, d, h, at: [x, z], body: WHITE, radius: 0.012, legs: lift ? { h: lift, colour: "#9aa0a6", inset: 0.04 } : null });
  const cy = c.lift + h * 0.5;
  const r = Math.min(w, h) * 0.4;
  put("#dfe3e6", (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [c.lift + 0.02, c.lift + h - 0.02], c.front + 0.0015));
  put("#f6f7f7", (m) => lathe(m, [[0, 0], [r, 0], [r, 0.03], [0, 0.03]], { segments: 48, place: along([x, cy, c.front], [0, 0, 1]) }));
  put("#2a2d31", (m) =>
    [[0.78, 22], [0.55, 16]].forEach(([f, n]) =>
      range(0, n - 1, n).forEach((i) => {
        const a = (i / n) * TAU;
        lathe(m, [[r * 0.07, 0], [r * 0.07, 0.032], [0, 0.032]], { segments: 12, place: along([x + Math.cos(a) * r * f, cy + Math.sin(a) * r * f, c.front], [0, 0, 1]) });
      })
    )
  );
  put(STEEL, (m) => lathe(m, [[r * 0.2, 0], [r * 0.2, 0.04], [0, 0.045]], { segments: 24, place: along([x, cy, c.front], [0, 0, 1]) }));
  const hinge = pose({ x: x + w / 2, y: c.lift, z: c.front, turnY: -1.75 });
  put(WHITE, (m) => placed(m, hinge, (mm) => box(mm, [0, w - 0.01], [0.01, h - 0.01], [0, 0.02], 0.01)));
  put("#d6dadd", (m) => placed(m, hinge, (mm) => frontPatch(mm, [0.04, w - 0.05], [0.05, h - 0.05], -0.001)));
  put("#9aa0a6", (m) => placed(m, hinge, (mm) => box(mm, [w - 0.06, w - 0.03], [h * 0.4, h * 0.6], [0.02, 0.035], 0.006)));
  return c;
}

function valvePanel(put, x, { w = 0.34, d = 0.42, h = 0.78 } = {}) {
  const c = cabinet(put, { w, d, h, at: [x, 0], body: "#c9cdd1", radius: 0.008 });
  put("#d9dcdf", (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [0.2, h - 0.03], c.front + 0.0015));
  range(x - w / 2 + 0.06, x + w / 2 - 0.06, 3).forEach((vx) =>
    range(0.32, h - 0.1, 4).forEach((vy) => {
      put(STEEL, (m) => lathe(m, [[0.022, 0], [0.022, 0.02], [0, 0.022]], { segments: 18, place: along([vx, vy, c.front], [0, 0, 1]) }));
      put("#3a6fd0", (m) => box(m, [vx - 0.006, vx + 0.006], [vy - 0.03, vy + 0.03], [c.front + 0.022, c.front + 0.03], 0.003));
    })
  );
  cable(put, "#cfd3d6", [[x - 0.1, h - 0.1, c.front + 0.02], [x - 0.12, 0.4, c.front + 0.05], [x + 0.05, 0.25, c.front + 0.04], [x + 0.1, 0.32, c.front + 0.02]], 0.004);
  put("#2a2c2f", (m) => box(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [0.04, 0.17], [c.front - 0.01, c.front + 0.01], 0.006));
}

function continuous(put) {
  cabinet(put, { w: 0.42, d: 0.5, h: 0.66, at: [-0.6, 0], body: WHITE, radius: 0.012, patches: [{ x: [-0.19, 0.19], y: [0.02, 0.64], colour: "#e6e9eb" }] });
  valvePanel(put, -0.18);
  rotorCabinet(put, 0.32, 0, { w: 0.5, d: 0.5, h: 0.62 });
}

function gmp(put) {
  const c = cabinet(put, { w: 0.26, d: 0.34, h: 1.1, at: [-0.42, 0], body: "#b9bec2", radius: 0.01 });
  put("#2a2c2f", (m) => box(m, [-0.53, -0.31], [0.82, 1.0], [c.front - 0.02, c.front + 0.01], 0.008));
  put("glossBlack", (m) => frontPatch(m, [-0.52, -0.32], [0.84, 0.98], c.front + 0.0115));
  put("#9aa0a6", (m) => box(m, [-0.54, -0.3], [0.68, 0.7], [c.front - 0.02, c.front + 0.12], 0.006));
  rotorCabinet(put, 0.12, 0.02, { w: 0.6, d: 0.55, h: 0.62, lift: 0.25 });
}

function columnFrame(put, x, z, n = 4) {
  put(STEEL, (m) => {
    [-0.16, 0.16].forEach((dx) => [-0.12, 0.12].forEach((dz) => box(m, [x + dx - 0.012, x + dx + 0.012], [0.06, 1.1], [z + dz - 0.012, z + dz + 0.012], 0.004)));
    [0.06, 0.6, 1.08].forEach((y) => box(m, [x - 0.17, x + 0.17], [y, y + 0.025], [z - 0.13, z + 0.13], 0.004));
  });
  put("#3a3c3e", (m) => [-0.15, 0.15].forEach((dx) => [-0.11, 0.11].forEach((dz) => disc(m, x + dx, z + dz, 0.025, 0, 0.06, 14))));
  range(x - 0.11, x + 0.11, n).forEach((cx) => {
    put(STEEL, (m) => lathe(m, [[0, 0.12], [0.032, 0.12], [0.036, 0.15], [0.036, 0.95], [0.032, 0.98], [0, 0.98]], { segments: 24, place: (p, nn) => [[p[0] + cx, p[1], p[2] + z], nn] }));
    put(STEEL, (m) => disc(m, cx, z, 0.006, 0.98, 1.12, 8));
  });
}

function icpc(put) {
  rotorCabinet(put, -0.5, 0.05, { w: 0.62, d: 0.6, h: 0.72, lift: 0.08 });
  columnFrame(put, 0.12, -0.05);
  columnFrame(put, 0.55, 0.05, 3);
}

function modeler(put) {
  const f = cabinet(put, { w: 0.4, d: 0.36, h: 0.12, at: [-0.48, 0.04], body: "#3a3d40", radius: 0.01 });
  put("#f2f3f4", (m) => range(-0.65, -0.31, 9).forEach((x) => range(-0.1, 0.18, 6).forEach((z) => disc(m, x, z, 0.012, f.top, f.top + 0.09, 10))));
  [[0.0, 0.14], [0.14, 0.12], [0.26, 0.12]].forEach(([y, h]) => {
    const c = cabinet(put, { w: 0.34, d: 0.4, h, at: [0.0, -0.02], body: WHITE, radius: 0.01 });
    put("#d6dadd", (m) => frontPatch(m, [-0.15, 0.15], [y + 0.02, y + h - 0.02], c.front + 0.0015));
    put("glossBlack", (m) => frontPatch(m, [-0.13, -0.03], [y + h * 0.5, y + h - 0.025], c.front + 0.002));
    put(STEEL, (m) => lathe(m, [[0.02, 0], [0.02, 0.02], [0, 0.022]], { segments: 16, place: along([0.08, y + h * 0.5, c.front], [0, 0, 1]) }));
  });
  put("#eef0f1", (m) => [0.14, 0.26].forEach((y) => box(m, [-0.17, 0.17], [y - 0.002, y + 0.002], [-0.22, 0.18], 0.004)));
  const p = cabinet(put, { w: 0.4, d: 0.46, h: 0.34, at: [0.48, -0.05], body: "#f2f3f4", radius: 0.012 });
  put("#2f5fa8", (m) => box(m, [0.66, 0.69], [0.0, 0.34], [-0.28, 0.18], 0.006));
  put("#2a2c2f", (m) => frontPatch(m, [0.32, 0.62], [0.05, 0.3], p.front + 0.0015));
  [[0.36, 0.26, "#2f9d55"], [0.4, 0.26, "#d23a3a"]].forEach(([x, y, col]) => put(col, (m) => lathe(m, [[0.008, 0], [0.008, 0.004], [0, 0.005]], { segments: 12, place: along([x, y, p.front], [0, 0, 1]) })));
}

const BUILDERS = { continuous, gmp, icpc, modeler };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.continuous)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
