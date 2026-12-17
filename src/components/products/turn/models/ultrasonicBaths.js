// Ultrasonic baths, drawn from the product photos: the BANDELIN SONOREX
// DIGITEC DT and SUPER RK ranges (groups of steel baths in several sizes
// with blue control fronts, handles, knobs, and the round RK bath), and the
// Inkarp ultrasonic bath and cleaner (steel tanks with black or navy
// control fronts, side handles and a drain valve). No lettering, logos or
// readings.

import { painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS } from "./kit";

const STEEL = { ...MATERIALS.steel, color: [0.8, 0.81, 0.83] };
const BLUE = "#21499a";
const DARK = "#1f2226";

/** A steel tank centred at (x, z) with a control front, handles and an optional lid. */
function tank(put, x, z, { w, d, h, front = BLUE, frontH = 0.6, knob = false, lid = false, handles = "steel", valve = false, screen = true }) {
  const fz = z + d / 2;
  put(STEEL, (m) => box(m, [x - w / 2, x + w / 2], [0.01, h], [z - d / 2, fz], 0.012));
  put(DARK, (m) => box(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [0, 0.012], [z - d / 2 + 0.01, fz - 0.01], 0.01));
  put(STEEL, (m) => box(m, [x - w / 2 - 0.006, x + w / 2 + 0.006], [h - 0.012, h], [z - d / 2 - 0.006, fz + 0.006], 0.012));
  put("#4b5056", (m) => box(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [h - 0.0, h + 0.001], [z - d / 2 + 0.02, fz - 0.02], 0.008));
  if (lid) put(STEEL, (m) => box(m, [x - w / 2 + 0.005, x + w / 2 - 0.005], [h, h + 0.012], [z - d / 2 + 0.005, fz - 0.005], 0.012));
  put(front, (m) => frontPatch(m, [x - w / 2 + 0.015, x + w / 2 - 0.015], [0.03, 0.03 + (h - 0.05) * frontH], fz + 0.0015));
  if (screen) put("glossBlack", (m) => frontPatch(m, [x - w * 0.3, x + w * 0.05], [0.03 + (h - 0.05) * frontH * 0.45, 0.03 + (h - 0.05) * frontH * 0.8], fz + 0.002));
  if (knob) put("#d8dadc", (m) => lathe(m, [[0.02, 0], [0.02, 0.014], [0.016, 0.018], [0, 0.019]], { segments: 20, place: along([x + w * 0.25, 0.03 + (h - 0.05) * frontH * 0.5, fz], [0, 0, 1]) }));
  put(handles === "black" ? DARK : STEEL, (m) => [-1, 1].forEach((s) => box(m, s < 0 ? [x - w / 2 - 0.03, x - w / 2] : [x + w / 2, x + w / 2 + 0.03], [h - 0.09, h - 0.03], [z - d * 0.2, z + d * 0.2], 0.01)));
  if (valve) {
    put("steel", (m) => lathe(m, [[0.008, 0], [0.008, 0.04]], { segments: 10, place: along([x + w / 2, 0.08, z + d * 0.2], [1, 0, 0]) }));
    put("#d23a2a", (m) => box(m, [x + w / 2 + 0.03, x + w / 2 + 0.07], [0.09, 0.1], [z + d * 0.2 - 0.008, z + d * 0.2 + 0.008], 0.004));
  }
}

function digitec(put) {
  tank(put, -0.02, -0.18, { w: 0.34, d: 0.26, h: 0.3 });
  tank(put, -0.36, -0.02, { w: 0.24, d: 0.16, h: 0.2 });
  tank(put, 0.34, -0.04, { w: 0.3, d: 0.2, h: 0.24 });
  tank(put, -0.26, 0.24, { w: 0.18, d: 0.12, h: 0.16 });
  tank(put, 0.02, 0.2, { w: 0.16, d: 0.14, h: 0.22 });
}

function superRk(put) {
  tank(put, 0.1, -0.24, { w: 0.5, d: 0.3, h: 0.32, screen: false, knob: true, frontH: 0.4 });
  tank(put, 0.18, 0.0, { w: 0.42, d: 0.24, h: 0.26, screen: false, knob: true, frontH: 0.4 });
  tank(put, -0.3, 0.0, { w: 0.26, d: 0.18, h: 0.22, screen: false, knob: true, frontH: 0.5 });
  tank(put, -0.04, 0.24, { w: 0.24, d: 0.16, h: 0.2, screen: false, knob: true, frontH: 0.5 });
  tank(put, -0.34, 0.26, { w: 0.18, d: 0.12, h: 0.14, screen: false, knob: true, frontH: 0.5 });
  put(STEEL, (m) => lathe(m, [[0, 0.01], [0.1, 0.01], [0.1, 0.2], [0.104, 0.205], [0.092, 0.205], [0.092, 0.02]], { segments: 40, place: (p, n) => [[p[0] + 0.36, p[1], p[2] + 0.26], n] }));
  put(DARK, (m) => disc(m, 0.36, 0.26, 0.095, 0, 0.012, 32));
  put(BLUE, (m) => lathe(m, [[0.1005, 0.03], [0.1005, 0.12]], { segments: 14, from: Math.PI * 0.3, to: Math.PI * 0.7, place: (p, n) => [[p[0] + 0.36, p[1], p[2] + 0.26], n] }));
  put("#d8dadc", (m) => lathe(m, [[0.018, 0], [0.018, 0.014], [0, 0.016]], { segments: 18, place: along([0.36, 0.075, 0.36], [0, 0, 1]) }));
}

const BUILDERS = {
  digitec,
  superRk,
  inkarpBath: (put) => tank(put, 0, 0, { w: 0.34, d: 0.26, h: 0.38, front: DARK, frontH: 0.86, knob: true, handles: "black", valve: true }),
  inkarpCleaner: (put) => tank(put, 0, 0, { w: 0.4, d: 0.28, h: 0.3, front: "#273449", frontH: 0.8, handles: "black", valve: true }),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.digitec)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
