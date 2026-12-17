// Chemspeed automation, drawn from the product photos: the FLEX cells
// (blue frame, glazed upper enclosure with the robot head and racks
// inside, stainless lower cabinet on castors) as AUTOPLANT, iSYNTH and the
// twin-bay QuEChERS with its centre screen; the SWING SP under its clear
// hood on a blue table frame; and the CRYSTAL POWDERDOSE benchtop unit.
// Screens are left blank; no lettering, logos or readings.

import { cabinet, glassBox, painter, range } from "./archetypes";
import { box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, placed, pose } from "./kit";

const BLUE = "#2c78c8";
const STEEL = "aluminium";
const DARK = "#2a2c2f";

/** Inside an enclosure: a gantry rail, a robot head on it and racks of vials below. */
function robot(put, [x0, x1], y, z, { racks = 3, head = DARK } = {}) {
  put("#c9ccd0", (m) => box(m, [x0, x1], [y + 0.36, y + 0.4], [z - 0.04, z], 0.006));
  const hx = x0 + (x1 - x0) * 0.35;
  put(head, (m) => box(m, [hx - 0.05, hx + 0.05], [y + 0.2, y + 0.38], [z - 0.02, z + 0.06], 0.01));
  put("steel", (m) => disc(m, hx, z + 0.02, 0.01, y + 0.1, y + 0.2, 12));
  put("#e9ebec", (m) => range(x0 + 0.06, x1 - 0.06, racks).forEach((rx) => box(m, [rx - 0.05, rx + 0.05], [y, y + 0.05], [z - 0.08, z + 0.08], 0.006)));
  put("#b8bcc0", (m) => range(x0 + 0.06, x1 - 0.06, racks).forEach((rx) => range(rx - 0.035, rx + 0.035, 3).forEach((vx) => range(z - 0.05, z + 0.05, 3).forEach((vz) => disc(m, vx, vz, 0.008, y + 0.05, y + 0.08, 10)))));
}

/** A FLEX cell centred at x: castors, steel lower cabinet, blue posts and rails, glazed upper bay. */
function flexCell(put, x, { w = 0.7, d = 0.75, low = 0.75, high = 0.85, screen = false } = {}) {
  const c = cabinet(put, {
    w,
    d,
    h: low,
    at: [x, 0],
    body: STEEL,
    radius: 0.01,
    legs: { h: 0.06, type: "castors", colour: "#3a3c3e", inset: 0.06 },
    doors: [{ x: [-w / 2 + 0.04, w / 2 - 0.04], y: [0.05, low - 0.06], colour: "#c4c8cc", radius: 0.006, handle: { type: "tab", x: w / 2 - 0.1, y: low * 0.5, len: 0.06, colour: DARK } }],
  });
  const top = c.top + high;
  put(DARK, (m) => box(m, [x - w / 2, x + w / 2], [c.top, c.top + 0.03], [-d / 2, d / 2], 0.01));
  glassBox(put, [x - w / 2 + 0.03, x + w / 2 - 0.03], [c.top + 0.03, top - 0.06], [-d / 2 + 0.03, d / 2 - 0.03], { frame: null, posts: null, alpha: 0.14 });
  put("#eef0f2", (m) => box(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [c.top + 0.03, top - 0.06], [-d / 2 + 0.02, -d / 2 + 0.035], 0.004));
  robot(put, [x - w / 2 + 0.06, x + w / 2 - 0.06], c.top + 0.06, 0.0);
  put(BLUE, (m) => {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(m, [x + sx * w / 2 - 0.035, x + sx * w / 2 + 0.035].sort((a, b) => a - b), [c.lift, top], [sz * d / 2 - 0.035, sz * d / 2 + 0.035].sort((a, b) => a - b), 0.008)));
    box(m, [x - w / 2 - 0.035, x + w / 2 + 0.035], [top - 0.07, top], [-d / 2 - 0.035, d / 2 + 0.035], 0.01);
  });
  put("#eef0f2", (m) => box(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [top, top + 0.012], [-d / 2 + 0.01, d / 2 - 0.01], 0.01));
  if (screen) {
    put(DARK, (m) => box(m, [x - 0.2, x + 0.2], [c.top + 0.45, c.top + 0.7], [d / 2 - 0.02, d / 2 + 0.02], 0.01));
    put("glossBlack", (m) => frontPatch(m, [x - 0.185, x + 0.185], [c.top + 0.465, c.top + 0.685], d / 2 + 0.021));
  }
  return { top, front: d / 2 };
}

function quechers(put) {
  flexCell(put, -0.38, { w: 0.76 });
  flexCell(put, 0.38, { w: 0.76 });
  put(BLUE, (m) => box(m, [-0.06, 0.06], [0.06, 1.66], [0.3, 0.41], 0.008));
  put(DARK, (m) => box(m, [-0.2, 0.2], [1.22, 1.46], [0.38, 0.42], 0.01));
  put("glossBlack", (m) => frontPatch(m, [-0.185, 0.185], [1.235, 1.445], 0.4215));
  put(DARK, (m) => placed(m, pose({ x: 0.06, y: 1.0, z: 0.25, turnY: -0.5 }), (mm) => box(mm, [0, 0.3], [0, 0.04], [-0.03, 0.03], 0.01)));
}

function swing(put) {
  const w = 1.3;
  const d = 0.75;
  const y0 = 0.78;
  put("#3a3c3e", (m) => [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => lathe(m, [[0, 0], [0.03, 0], [0.03, 0.05], [0, 0.05]], { segments: 14, place: moveTo(sx * (w / 2 - 0.06), 0, sz * (d / 2 - 0.06)) }))));
  put(BLUE, (m) => {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(m, [sx * (w / 2 - 0.06) - 0.025, sx * (w / 2 - 0.06) + 0.025], [0.05, y0], [sz * (d / 2 - 0.06) - 0.025, sz * (d / 2 - 0.06) + 0.025], 0.006)));
    box(m, [-w / 2 + 0.03, w / 2 - 0.03], [0.2, 0.24], [-d / 2 + 0.03, d / 2 - 0.03], 0.008);
    box(m, [-w / 2, w / 2], [y0 - 0.03, y0], [-d / 2, d / 2], 0.01);
  });
  put(STEEL, (m) => box(m, [-w / 2 + 0.01, w / 2 - 0.01], [y0 - 0.2, y0 - 0.03], [-d / 2 + 0.01, d / 2 - 0.01], 0.008));
  put("#dfe2e4", (m) => box(m, [-w / 2, w / 2], [y0, y0 + 0.02], [-d / 2, d / 2], 0.01));
  put("#eef0f2", (m) => box(m, [-w / 2 + 0.02, w / 2 - 0.02], [y0 + 0.02, y0 + 0.7], [-d / 2, -d / 2 + 0.02], 0.004));
  glassBox(put, [-w / 2 + 0.02, w / 2 - 0.02], [y0 + 0.02, y0 + 0.68], [-d / 2 + 0.02, d / 2 - 0.02], { frame: "#e4e7ea", posts: "#d0d4d8", alpha: 0.15, top: 0.025 });
  put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => box(m, [-w / 2 + 0.04, w / 2 - 0.04], [y0 + 0.68, y0 + 0.72], [-d / 2 + 0.06, d / 2 - 0.06], 0.04));
  put(BLUE, (m) => box(m, [-w / 2 + 0.06, w / 2 - 0.06], [y0 + 0.56, y0 + 0.6], [-0.2, -0.16], 0.008));
  put(BLUE, (m) => box(m, [-0.3, -0.22], [y0 + 0.3, y0 + 0.58], [-0.18, -0.1], 0.008));
  put(DARK, (m) => box(m, [-0.15, -0.05], [y0 + 0.25, y0 + 0.5], [-0.12, -0.04], 0.01));
  robot(put, [-0.5, 0.5], y0 + 0.02, 0.05, { racks: 5 });
}

function crystal(put) {
  put(DARK, (m) => box(m, [-0.28, 0.28], [0, 0.06], [-0.24, 0.26], 0.03));
  put("#f2f3f4", (m) => box(m, [-0.28, 0.28], [0.06, 0.14], [-0.24, 0.22], 0.03));
  put("#f2f3f4", (m) => box(m, [-0.28, -0.2], [0.14, 0.62], [-0.24, 0.0], 0.02));
  put("#f2f3f4", (m) => box(m, [-0.28, 0.28], [0.5, 0.62], [-0.24, -0.12], 0.02));
  put("#f2f3f4", (m) => box(m, [-0.28, 0.28], [0.14, 0.62], [-0.24, -0.2], 0.02));
  glassBox(put, [-0.27, 0.27], [0.14, 0.6], [-0.2, 0.2], { frame: "#f2f3f4", posts: null, alpha: 0.14, top: 0.02 });
  put(DARK, (m) => box(m, [-0.08, 0.0], [0.3, 0.5], [-0.12, -0.04], 0.01));
  put("#c9ccd0", (m) => box(m, [-0.18, 0.2], [0.5, 0.53], [-0.12, -0.08], 0.006));
  put("#eef0f2", (m) => range(0.04, 0.2, 6).forEach((x) => disc(m, x, -0.05, 0.018, 0.14, 0.26, 16)));
  put(DARK, (m) => range(0.04, 0.2, 6).forEach((x) => disc(m, x, -0.05, 0.019, 0.26, 0.28, 16)));
  put("#d9dcdf", (m) => box(m, [-0.18, 0.02], [0.14, 0.17], [-0.02, 0.12], 0.006));
  put(DARK, (m) => placed(m, pose({ x: 0.12, y: 0.06, z: 0.24, tiltX: -0.6 }), (mm) => box(mm, [-0.13, 0.13], [0, 0.14], [-0.01, 0.01], 0.012)));
  put("glossBlack", (m) => placed(m, pose({ x: 0.12, y: 0.06, z: 0.24, tiltX: -0.6 }), (mm) => frontPatch(mm, [-0.12, 0.12], [0.01, 0.13], 0.011)));
}

const BUILDERS = {
  autoplant: (put) => flexCell(put, 0, { w: 0.76, d: 0.8 }),
  crystal,
  isynth: (put) => flexCell(put, 0, { w: 0.64, d: 0.8, high: 0.9 }),
  quechers,
  swing,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.autoplant)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
