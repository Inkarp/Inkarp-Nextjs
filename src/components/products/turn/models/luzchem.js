// Luzchem photochemistry range, drawn from the product photos: the
// Photoreactor XL with its yellow-tinted door, the LZC photoreactor with
// its door open on the lamps, the solar simulator chamber, the LED, Xenon
// and well plate illuminators, and the laser flash photolysis bench (optics
// plate, controller and oscilloscope). Light is drawn as plain bright
// colour. No lettering, logos or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, placed, pose } from "./kit";

const STEEL = "aluminium";
const BLACK = "#1d1f22";
const LAMP = { color: [0.86, 0.92, 1], shine: 120, spec: 0.8 };
const BLUE_GLOW = { color: [0.35, 0.72, 1], shine: 110, spec: 0.8 };
const CYAN_GLOW = { ...MATERIALS.glass, color: [0.55, 0.98, 0.95], alpha: 0.75 };

function knob(put, x, y, z, r = 0.016, colour = "#d8dadc") {
  put(colour, (m) => lathe(m, [[r, 0], [r, r * 0.8], [r * 0.85, r], [0, r * 1.05]], { segments: 22, place: along([x, y, z], [0, 0, 1]) }));
}

function photoreactorXl(put) {
  const c = cabinet(put, {
    w: 0.52,
    d: 0.44,
    h: 0.74,
    body: STEEL,
    radius: 0.008,
    doors: [{ x: [-0.25, 0.1], y: [0.03, 0.64], colour: "#d6ae12", radius: 0.006, window: { x: [-0.235, 0.085], y: [0.045, 0.625], interior: "#b8931a" }, handle: { type: "tab", x: 0.075, y: 0.33, len: 0.05, colour: BLACK } }],
    patches: [{ x: [-0.25, 0.25], y: [0.655, 0.73], colour: "#2a2c2f" }],
  });
  put(BLACK, (m) => [[-0.235, 0.05], [0.085, 0.05], [-0.235, 0.62], [0.085, 0.62]].forEach(([x, y]) => lathe(m, [[0.009, 0], [0.009, 0.006], [0, 0.008]], { segments: 12, place: along([x, y, c.front + 0.019], [0, 0, 1]) })));
  put("#e9e3c6", (m) => [0.17, 0.2].forEach((x) => box(m, [x - 0.008, x + 0.008], [0.08, 0.6], [c.front - 0.02, c.front + 0.002], 0.006)));
  put("glossBlack", (m) => frontPatch(m, [-0.15, -0.08], [0.675, 0.71], c.front + 0.003));
  knob(put, -0.2, 0.692, c.front, 0.012, "#2e9b54");
  knob(put, -0.03, 0.692, c.front, 0.022, "#c83228");
  knob(put, 0.2, 0.692, c.front, 0.016, "#2e9b54");
  put("#4b4f54", (m) => [-0.27, 0.27].forEach((x) => box(m, [x - 0.012, x + 0.012], [0.02, 0.7], [-0.2, 0.2], 0.004)));
}

function lzc(put) {
  const w = 0.46;
  const d = 0.42;
  const h = 0.4;
  const fz = d / 2;
  put(STEEL, (m) => {
    box(m, [-w / 2, w / 2], [0, 0.1], [-fz, fz], 0.008);
    box(m, [-w / 2, w / 2], [h - 0.03, h], [-fz, fz], 0.008);
    box(m, [-w / 2, -w / 2 + 0.03], [0.1, h - 0.03], [-fz, fz], 0.004);
    box(m, [w / 2 - 0.03, w / 2], [0.1, h - 0.03], [-fz, fz], 0.004);
    box(m, [-w / 2, w / 2], [0.1, h - 0.03], [-fz, -fz + 0.02], 0.004);
  });
  put("#dde6f2", (m) => frontPatch(m, [-w / 2 + 0.03, w / 2 - 0.03], [0.1, h - 0.03], -fz + 0.021));
  put(LAMP, (m) => range(0.14, h - 0.07, 5).forEach((y) => [-w / 2 + 0.04, w / 2 - 0.04].forEach((x) => lathe(m, [[0.009, -fz + 0.03], [0.009, fz - 0.04]], { segments: 12, place: (p, n) => [[p[0] + x, p[2] + y, p[1]], [n[0], n[2], n[1]]] }))));
  put(BLUE_GLOW, (m) => range(-w / 2 + 0.06, w / 2 - 0.06, 7).forEach((x) => disc(m, x, -0.02, 0.012, h - 0.05, h - 0.03, 14)));
  put("#c8362c", (m) => box(m, [-0.19, -0.15], [0.03, 0.075], [fz, fz + 0.014], 0.004));
  range(-0.09, 0.05, 4).forEach((x) => put("#3a9bd8", (m) => lathe(m, [[0.006, 0], [0.006, 0.004], [0, 0.005]], { segments: 12, place: along([x, 0.05, fz], [0, 0, 1]) })));
  knob(put, 0.15, 0.05, fz, 0.014, BLACK);
  put(STEEL, (m) => placed(m, pose({ x: w / 2, z: fz, turnY: -1.35 }), (mm) => box(mm, [0, w - 0.03], [0.02, h - 0.01], [0, 0.014], 0.006)));
  put("#e9eef5", (m) => placed(m, pose({ x: w / 2, z: fz, turnY: -1.35 }), (mm) => frontPatch(mm, [0.03, w - 0.06], [0.05, h - 0.04], -0.001)));
}

function solar(put) {
  const w = 0.62;
  const d = 0.5;
  const h = 0.46;
  put("steel", (m) => {
    box(m, [-w / 2, w / 2], [0, 0.012], [-d / 2, d / 2], 0.004);
    box(m, [-w / 2, w / 2], [h - 0.012, h], [-d / 2, d / 2], 0.004);
    box(m, [-w / 2, -w / 2 + 0.012], [0, h], [-d / 2, d / 2], 0.002);
    box(m, [w / 2 - 0.012, w / 2], [0, h], [-d / 2, d / 2], 0.002);
    box(m, [-w / 2, w / 2], [0, h], [-d / 2, -d / 2 + 0.012], 0.002);
  });
  put(BLACK, (m) => [-1, 1].forEach((s) => range(0.14, 0.32, 3).forEach((y) => range(-0.18, -0.06, 4).forEach((z) => lathe(m, [[0.007, 0], [0.007, 0.002]], { segments: 10, place: along([s * (w / 2 - 0.013), y, z], [s, 0, 0]) })))));
  put(BLACK, (m) => lathe(m, [[0, h - 0.012], [0.05, h - 0.012], [0.055, h - 0.04], [0.045, h - 0.05], [0, h - 0.05]], { segments: 30 }));
  put({ color: [1, 0.98, 0.9], shine: 120, spec: 0.8 }, (m) => disc(m, 0, 0, 0.035, h - 0.053, h - 0.05, 24));
  put(BLACK, (m) => box(m, [-0.16, 0.16], [0.13, 0.145], [-0.12, 0.12], 0.006));
  put("#2a2c2f", (m) => box(m, [-0.15, 0.15], [0.145, 0.148], [-0.11, 0.11], 0.004));
  put("steel", (m) => [[-0.13, -0.09], [0.13, -0.09], [-0.13, 0.09], [0.13, 0.09]].forEach(([x, z]) => disc(m, x, z, 0.01, 0.012, 0.13, 14)));
}

function wellPlate(put) {
  const c = cabinet(put, { w: 0.3, d: 0.42, h: 0.1, body: BLACK, radius: 0.025, legs: { h: 0.012, colour: "#111214", inset: 0.04 } });
  put("#2a2d31", (m) => frontPatch(m, [-0.09, 0.09], [0.022, 0.05], c.front + 0.0015));
  [-0.05, 0.03].forEach((x) => put("steel", (m) => lathe(m, [[0.011, 0], [0.011, 0.012], [0.007, 0.014], [0, 0.014]], { segments: 18, place: along([x, 0.085, c.front], [0, 0, 1]) })));
  put("#c8362c", (m) => lathe(m, [[0.005, 0], [0.005, 0.004], [0, 0.005]], { segments: 10, place: along([0.12, 0.09, c.front], [0, 0, 1]) }));
  put(BLUE_GLOW, (m) => box(m, [-0.135, 0.135], [c.top, c.top + 0.008], [-0.19, 0.19], 0.01));
  put({ ...MATERIALS.glass, color: [0.6, 0.85, 1], alpha: 0.5 }, (m) => box(m, [-0.12, 0.12], [c.top + 0.008, c.top + 0.07], [-0.17, 0.17], 0.008));
  put("#123a6a", (m) => range(-0.09, 0.09, 4).forEach((x) => range(-0.14, 0.14, 6).forEach((z) => disc(m, x, z, 0.019, c.top + 0.07, c.top + 0.072, 16))));
}

function xenon(put) {
  const c = cabinet(put, { w: 0.36, d: 0.32, h: 0.2, body: "#8d9399", radius: 0.01, legs: { h: 0.025, colour: "steel", inset: 0.05 } });
  put("#3a3e43", (m) => frontPatch(m, [-0.17, 0.17], [0.035, 0.215], c.front + 0.0015));
  put(BLACK, (m) => box(m, [-0.08, -0.01], [0.06, 0.13], [c.front, c.front + 0.04], 0.006));
  put("#0c0d0e", (m) => lathe(m, [[0.014, 0], [0.014, 0.002], [0, 0.002]], { segments: 18, place: along([-0.045, 0.095, c.front + 0.04], [0, 0, 1]) }));
  knob(put, 0.07, 0.095, c.front, 0.02, "#e3e5e7");
  put("#d8dadc", (m) => frontPatch(m, [0.04, 0.1], [0.135, 0.16], c.front + 0.002));
  put(BLACK, (m) => lathe(m, [[0, 0], [0.09, 0], [0.09, 0.07], [0.08, 0.08], [0, 0.08]], { segments: 36, place: along([-0.18, 0.13, -0.05], [-1, 0, 0]) }));
  [0.09, 0.14].forEach((x) => put("steel", (m) => lathe(m, [[0.004, 0], [0.004, 0.008]], { segments: 8, place: along([x, 0.19, c.front], [0, 0, 1]) })));
}

function led(put) {
  const c = cabinet(put, { w: 0.4, d: 0.32, h: 0.11, body: BLACK, radius: 0.01, legs: { h: 0.01, colour: "#101112", inset: 0.04 } });
  put("#2a2d31", (m) => frontPatch(m, [-0.18, 0.18], [0.02, 0.11], c.front + 0.0015));
  range(-0.14, 0.0, 4).forEach((x) => put("#9aa0a6", (m) => box(m, [x - 0.018, x + 0.018], [0.035, 0.09], [c.front, c.front + 0.01], 0.005)));
  [0.07, 0.13].forEach((x) => knob(put, x, 0.07, c.front, 0.014, "#2e9b54"));
  put(BLACK, (m) => box(m, [-0.12, 0.12], [c.top, c.top + 0.02], [-0.1, 0.06], 0.006));
  put("#2c2f33", (m) => box(m, [-0.11, -0.03], [c.top + 0.02, c.top + 0.16], [-0.08, 0.02], 0.008));
  put("#3b3f44", (m) => range(c.top + 0.035, c.top + 0.145, 6).forEach((y) => box(m, [-0.115, -0.025], [y, y + 0.006], [-0.085, 0.025], 0.002)));
  put("#2c2f33", (m) => box(m, [0.04, 0.11], [c.top + 0.02, c.top + 0.09], [-0.06, 0.03], 0.006));
  put(CYAN_GLOW, (m) => box(m, [-0.03, 0.04], [c.top + 0.03, c.top + 0.11], [-0.05, 0.02], 0.01));
  put(CYAN_GLOW, (m) => lathe(m, [[0, 0], [0.03, 0], [0.03, 0.03], [0, 0.03]], { segments: 24, place: along([-0.03, c.top + 0.09, -0.03], [-1, 0, 0]) }));
}

function lfp(put) {
  put("steel", (m) => box(m, [-0.5, 0.02], [0.012, 0.026], [-0.2, 0.2], 0.006));
  put(BLACK, (m) => [[-0.48, -0.18], [0, -0.18], [-0.48, 0.18], [0, 0.18]].forEach(([x, z]) => disc(m, x, z, 0.012, 0, 0.012, 12)));
  put(BLACK, (m) => box(m, [-0.3, -0.06], [0.026, 0.15], [-0.17, -0.02], 0.008));
  put("#2c2f33", (m) => box(m, [-0.44, -0.36], [0.026, 0.11], [-0.02, 0.07], 0.006));
  put(BLACK, (m) => lathe(m, [[0.022, 0], [0.022, 0.22]], { segments: 18, place: along([-0.36, 0.07, 0.025], [1, 0, 0]) }));
  put(BLACK, (m) => lathe(m, [[0, 0], [0.03, 0], [0.03, 0.08], [0, 0.08]], { segments: 20, place: along([-0.47, 0.07, -0.08], [0, 0, 1]) }));
  cable(put, "#3a7fd0", [[-0.14, 0.07, 0.03], [-0.1, 0.04, 0.12], [0.0, 0.032, 0.17], [0.12, 0.04, 0.14], [0.2, 0.06, 0.125]], 0.005);
  const c = cabinet(put, { w: 0.34, d: 0.28, h: 0.13, at: [0.27, -0.02], body: "#2a2c2f", radius: 0.008 });
  put("#3a3e43", (m) => frontPatch(m, [0.12, 0.42], [0.02, 0.11], c.front + 0.0015));
  range(0.14, 0.4, 6).forEach((x) => range(0.04, 0.09, 2).forEach((y) => put("#cfd3d6", (m) => box(m, [x - 0.012, x + 0.012], [y - 0.01, y + 0.01], [c.front, c.front + 0.008], 0.003))));
  put("#c9cdd1", (m) => box(m, [0.13, 0.41], [0.13, 0.31], [-0.15, 0.09], 0.012));
  put("#3a3e43", (m) => frontPatch(m, [0.135, 0.405], [0.14, 0.3], 0.0915));
  put("glossBlack", (m) => frontPatch(m, [0.145, 0.3], [0.155, 0.29], 0.092));
  range(0.32, 0.39, 2).forEach((x) => range(0.17, 0.28, 3).forEach((y) => knob(put, x, y, 0.091, 0.01, "#d8dadc")));
}

const BUILDERS = { lfp, led, lzc, photoreactorXl, solar, wellPlate, xenon };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.lzc)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
