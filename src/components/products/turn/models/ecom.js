// ECOM preparative chromatography columns, drawn from the product photos:
// the DAC columns with their blue hydraulic cylinder, tie rods and tripod
// legs (PC01 HPLC, PC02 MPLC), the PC04 non-metal column with its screw
// and star knob, the PC06 column flange (the photo shows only the flange),
// the PC08 column on its stainless cabinet, and the SeparPress cabinet.
// SeparSys is read off its flow diagram (its page shows no photo of the
// system). No lettering, logos or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo, placed, rod, TAU } from "./kit";

const STEEL = "steel";
const BLUE = "#2338a0";
const PTFE = "#eef0ee";

function flange(put, y, r, t = 0.02, colour = STEEL) {
  put(colour, (m) => disc(m, 0, 0, r, y, y + t, 40));
}

function tieRods(put, n, radius, y0, y1, r = 0.007, start = Math.PI / 4) {
  put(STEEL, (m) => range(0, n - 1, n).forEach((i) => {
    const a = start + (i / n) * TAU;
    disc(m, Math.cos(a) * radius, Math.sin(a) * radius, r, y0, y1, 12);
  }));
}

/** A DAC column: tripod, column body, plates and rods, and the blue hydraulic cylinder above. */
function dac(put, { body = 0.07, blue = 0.032, height = 1 }) {
  const k = height;
  const top = 0.95 * k;
  put(STEEL, (m) =>
    range(0, 2, 3).forEach((i) => {
      const a = Math.PI / 2 + (i / 3) * TAU;
      rod(m, [Math.cos(a) * body * 0.9, 0.36 * k, Math.sin(a) * body * 0.9], [Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22], 0.008, 10);
      disc(m, Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0.016, 0, 0.006, 14);
    })
  );
  flange(put, 0.32 * k, body + 0.03, 0.02);
  put(STEEL, (m) => disc(m, 0, 0, body, 0.34 * k, 0.56 * k, 40));
  flange(put, 0.56 * k, body + 0.03, 0.02);
  tieRods(put, 4, body + 0.015, 0.3 * k, 0.72 * k, 0.006);
  flange(put, 0.62 * k, body + 0.02, 0.016);
  put("#1f2123", (m) => disc(m, 0, 0, body + 0.025, 0.7 * k, 0.72 * k, 36));
  put(STEEL, (m) => disc(m, 0, 0, blue * 0.5, 0.58 * k, 0.72 * k, 18));
  put(BLUE, (m) => lathe(m, [[0, 0.72 * k], [blue, 0.72 * k], [blue, top], [blue * 0.9, top + 0.01], [0, top + 0.01]], { segments: 30 }));
  put(STEEL, (m) => disc(m, 0, 0, blue * 1.1, top + 0.01, top + 0.03, 24));
  put("#c9ccd0", (m) => lathe(m, [[0.006, 0], [0.006, 0.05]], { segments: 10, place: along([0, 0.33 * k, body + 0.02], [0, -0.3, 1]) }));
}

function pc04(put) {
  put(PTFE, (m) => lathe(m, [[0, 0], [0.05, 0], [0.065, 0.015], [0.07, 0.04], [0.07, 0.36], [0.07, 0.36], [0, 0.36]], { segments: 40 }));
  [0.36, 0.42, 0.48].forEach((y) => put(PTFE, (m) => disc(m, 0, 0, 0.1, y, y + 0.025, 40)));
  put("#d7d9d7", (m) => disc(m, 0, 0, 0.075, 0.385, 0.42, 36));
  tieRods(put, 4, 0.085, 0.36, 0.53, 0.006);
  put(STEEL, (m) => disc(m, 0, 0, 0.012, 0.505, 0.78, 18));
  put("#d7d9d7", (m) => disc(m, 0, 0, 0.022, 0.6, 0.64, 18));
  put("#1d1f21", (m) => {
    disc(m, 0, 0, 0.018, 0.78, 0.8, 16);
    range(0, 4, 5).forEach((i) => {
      const a = (i / 5) * TAU;
      rod(m, [0, 0.8, 0], [Math.cos(a) * 0.045, 0.8, Math.sin(a) * 0.045], 0.011, 10);
      disc(m, Math.cos(a) * 0.045, Math.sin(a) * 0.045, 0.013, 0.79, 0.812, 12);
    });
  });
}

function pc06(put) {
  put(STEEL, (m) => lathe(m, [[0.13, 0], [0.21, 0], [0.215, 0.005], [0.215, 0.045], [0.21, 0.05], [0.13, 0.05], [0.13, 0.05], [0.13, 0]], { segments: 64 }));
  put("#1a1c1e", (m) => range(0, 7, 8).forEach((i) => {
    const a = Math.PI / 8 + (i / 8) * TAU;
    disc(m, Math.cos(a) * 0.18, Math.sin(a) * 0.18, 0.014, 0.0005, 0.0505, 16);
  }));
  put(PTFE, (m) => lathe(m, [[0.11, 0.0], [0.13, 0.0], [0.13, 0.052], [0.11, 0.052], [0.11, 0.052], [0.11, 0]], { segments: 56 }));
  put("#8e9398", (m) => disc(m, 0, 0, 0.11, 0.0, 0.048, 56));
  put("#a2a7ab", (m) => range(-0.09, 0.09, 10).forEach((x) => rod(m, [x, 0.0485, -Math.sqrt(0.0121 - x * x)], [x, 0.0485, Math.sqrt(0.0121 - x * x)], 0.0012, 4)));
}

function pc08(put) {
  const c = cabinet(put, { w: 0.5, d: 0.42, h: 0.36, body: STEEL, radius: 0.01, legs: { h: 0.05, type: "castors", colour: "#2a2c2e", inset: 0.05 } });
  put("#b9bec2", (m) => disc(m, 0, 0, 0.13, c.top, c.top + 0.02, 36));
  const y0 = c.top + 0.02;
  put(STEEL, (m) => disc(m, 0, 0, 0.045, y0, y0 + 0.4, 32));
  tieRods(put, 4, 0.09, y0, y0 + 0.62, 0.007);
  [0.42, 0.6].forEach((dy) => flange(put, y0 + dy, 0.11, 0.018));
  put(STEEL, (m) => disc(m, 0, 0, 0.012, y0 + 0.4, y0 + 0.6, 14));
  put("#2a2c2e", (m) => lathe(m, [[0.012, 0], [0.012, 0.012], [0, 0.014]], { segments: 14, place: along([-0.06, 0.25 + c.lift, c.front], [0, 0, 1]) }));
  put("#3a7fd0", (m) => lathe(m, [[0.008, 0], [0.008, 0.008], [0, 0.009]], { segments: 12, place: along([0.0, 0.25 + c.lift, c.front], [0, 0, 1]) }));
}

function separpress(put) {
  const c = cabinet(put, { w: 0.42, d: 0.52, h: 0.42, body: STEEL, radius: 0.015, legs: { h: 0.012, colour: "#2a2c2e", inset: 0.05 } });
  put("#e8eaec", (m) => lathe(m, [[0.02, 0], [0.02, 0.016], [0, 0.02]], { segments: 22, place: along([-0.05, 0.3, c.front], [0, 0, 1]) }));
  put("#2a2c2e", (m) => lathe(m, [[0.016, 0], [0.016, 0.012], [0, 0.014]], { segments: 18, place: along([0.04, 0.3, c.front], [0, 0, 1]) }));
  put(STEEL, (m) => lathe(m, [[0, 0], [0.045, 0], [0.045, 0.03], [0.035, 0.035], [0.035, 0.08], [0.042, 0.085], [0.042, 0.11], [0, 0.11]], { segments: 30, place: along([c.x1, 0.26, 0.12], [1, 0, 0]) }));
}

/**
 * SeparSys, read off its flow diagram: three solvent pumps in yellow housings
 * over their solvent bottles, the valve block with its gauge, the DAC column,
 * the detector cell, the oil pump with its gauge, and the fraction collector,
 * piped together on one base.
 */
function separsys(put) {
  const Y = 0.03;
  const YELLOW = "#d6a637";
  const PIPE = "#7d2830";
  put("#3a3d41", (m) => box(m, [-0.8, 0.84], [0, Y], [-0.32, 0.32], 0.012));

  // Pump rack: three pumps one above the other, each over its bottle.
  put(STEEL, (m) => [[-0.75, -0.25], [-0.43, -0.25], [-0.75, 0.05], [-0.43, 0.05]].forEach(([x, z]) => box(m, [x - 0.006, x + 0.006], [Y, Y + 0.64], [z - 0.006, z + 0.006], 0.002)));
  const bottles = [[-0.7, "#7cc96a"], [-0.59, "#a55bc9"], [-0.48, "#d4536b"]];
  [0, 1, 2].forEach((i) => {
    const y0 = Y + 0.02 + i * 0.2;
    put(YELLOW, (m) => box(m, [-0.74, -0.44], [y0, y0 + 0.17], [-0.24, 0.04], 0.01));
    put("#8f6d22", (m) => frontPatch(m, [-0.72, -0.46], [y0 + 0.02, y0 + 0.15], 0.0415));
    put("#4a4d52", (m) => lathe(m, [[0.045, 0], [0.045, 0.02], [0, 0.02]], { segments: 22, place: along([-0.66, y0 + 0.085, 0.04], [0, 0, 1]) }));
    put(STEEL, (m) => lathe(m, [[0.032, 0], [0.032, 0.028], [0.02, 0.038], [0, 0.038]], { segments: 22, place: along([-0.53, y0 + 0.085, 0.04], [0, 0, 1]) }));
    const [bx, colour] = bottles[i];
    put(colour, (m) => lathe(m, [[0, 0], [0.042, 0], [0.045, 0.01], [0.045, 0.13], [0.03, 0.16], [0.014, 0.17], [0.014, 0.19], [0, 0.19]], { segments: 24, place: moveTo(bx, Y, 0.18) }));
    cable(put, "#9aa3aa", [[bx, Y + 0.19, 0.18], [bx, Y + 0.25 + i * 0.06, 0.15], [-0.53, y0 + 0.05, 0.1], [-0.53, y0 + 0.05, 0.045]], 0.004);
    cable(put, PIPE, [[-0.44, y0 + 0.085, -0.1], [-0.38, y0 + 0.085, -0.06], [-0.34, 0.3, 0.0], [-0.33, 0.3, 0.02]], 0.005);
  });

  // Valve block on its post, with a gauge and two safety valves.
  put(STEEL, (m) => rod(m, [-0.28, Y, 0.02], [-0.28, 0.26, 0.02], 0.01, 12));
  put(STEEL, (m) => box(m, [-0.34, -0.22], [0.26, 0.34], [-0.02, 0.06], 0.008));
  put(STEEL, (m) => rod(m, [-0.28, 0.34, 0.02], [-0.28, 0.4, 0.02], 0.005, 10));
  put("#eef0f2", (m) => lathe(m, [[0.032, 0], [0.032, 0.012], [0, 0.012]], { segments: 24, place: along([-0.28, 0.43, 0.01], [0, 0, 1]) }));
  put("#2a2c2e", (m) => lathe(m, [[0.035, 0], [0.035, 0.01], [0.032, 0.012]], { segments: 24, place: along([-0.28, 0.43, 0.005], [0, 0, 1]) }));
  put("#7a2a30", (m) => [-0.31, -0.25].forEach((x) => box(m, [x - 0.018, x + 0.018], [0.27, 0.31], [0.06, 0.085], 0.004)));

  // The column, piped from the valve block.
  const column = (material, fn) => put(material, (m) => placed(m, moveTo(0.12, Y, -0.02), fn));
  dac(column, { body: 0.075, blue: 0.034 });
  cable(put, PIPE, [[-0.22, 0.3, 0.02], [-0.1, 0.32, 0.03], [0.02, 0.4, 0.02], [0.045, 0.42, 0.0]], 0.005);

  // Detector cell after the column, and the oil pump feeding the column's cylinder.
  put("#9b59c4", (m) => box(m, [0.36, 0.45], [Y, Y + 0.08], [0.12, 0.2], 0.008));
  put("#2a2c2e", (m) => frontPatch(m, [0.38, 0.43], [Y + 0.025, Y + 0.055], 0.2015));
  cable(put, PIPE, [[0.2, 0.38, 0.04], [0.32, 0.3, 0.12], [0.4, Y + 0.12, 0.16], [0.4, Y + 0.08, 0.16]], 0.005);
  put("#c8443b", (m) => box(m, [0.38, 0.52], [Y, Y + 0.12], [-0.24, -0.1], 0.01));
  put("#e08a8a", (m) => rod(m, [0.45, Y + 0.12, -0.17], [0.58, Y + 0.2, -0.17], 0.007, 10));
  put(STEEL, (m) => rod(m, [0.4, Y + 0.12, -0.12], [0.4, Y + 0.3, -0.12], 0.005, 10));
  put("#eef0f2", (m) => lathe(m, [[0.026, 0], [0.026, 0.01], [0, 0.01]], { segments: 22, place: along([0.4, Y + 0.32, -0.12], [0, 0, 1]) }));
  cable(put, PIPE, [[0.4, Y + 0.1, -0.24], [0.32, 0.6, -0.2], [0.2, 0.9, -0.08], [0.16, 0.92, -0.04]], 0.005);

  // Fraction collector on its stand, fed from the detector.
  put(STEEL, (m) => [[0.56, -0.12], [0.78, -0.12], [0.56, 0.1], [0.78, 0.1]].forEach(([x, z]) => box(m, [x - 0.006, x + 0.006], [Y, 0.42], [z - 0.006, z + 0.006], 0.002)));
  put(STEEL, (m) => box(m, [0.55, 0.79], [0.42, 0.43], [-0.13, 0.11], 0.006));
  put(YELLOW, (m) => box(m, [0.55, 0.79], [0.43, 0.66], [-0.13, 0.11], 0.01));
  put("#8f6d22", (m) => frontPatch(m, [0.57, 0.77], [0.45, 0.64], 0.1115));
  put("#eef0f2", (m) => lathe(m, [[0.045, 0], [0.045, 0.014], [0, 0.014]], { segments: 30, place: along([0.67, 0.585, 0.111], [0, 0, 1]) }));
  put("#2a2c2e", (m) => lathe(m, [[0.012, 0], [0.012, 0.02], [0, 0.02]], { segments: 14, place: along([0.67, 0.585, 0.111], [0, 0, 1]) }));
  [[0.6, "#7cc96a"], [0.67, "#a55bc9"], [0.74, "#d4536b"]].forEach(([x, colour]) => put(colour, (m) => box(m, [x - 0.022, x + 0.022], [0.46, 0.51], [0.105, 0.125], 0.004)));
  cable(put, "#6b3a7a", [[0.45, Y + 0.05, 0.16], [0.53, 0.2, 0.17], [0.6, 0.36, 0.16], [0.62, 0.46, 0.13]], 0.005);
}

const BUILDERS = {
  pc01: (put) => dac(put, { body: 0.075, blue: 0.034 }),
  pc02: (put) => dac(put, { body: 0.065, blue: 0.022, height: 0.95 }),
  pc04,
  pc06,
  pc08,
  separpress,
  separsys,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.pc01)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
