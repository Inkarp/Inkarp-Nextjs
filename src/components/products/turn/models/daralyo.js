// Dara Lyo pilot freeze dryers, drawn from the product photos: the LyoLab
// Mini (tall steel cabinet, blue-framed window, round port, screen, on
// castors), the LyoLab Pilot (steel cabinet with its shelf chamber door and
// handle), and the TriEpic (steel base with a box chamber, a round shelf
// chamber and a manifold rack on top). No lettering, logos or readings.

import { cabinet, glassBox, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, rod, TAU } from "./kit";

const STEEL = { ...MATERIALS.aluminium, color: [0.75, 0.76, 0.78] };
const DARK = "#24272a";

function screen(put, x, y, z, w = 0.1, h = 0.08) {
  put(DARK, (m) => box(m, [x - w / 2, x + w / 2], [y, y + h], [z, z + 0.012], 0.006));
  put("glossBlack", (m) => frontPatch(m, [x - w / 2 + 0.008, x + w / 2 - 0.008], [y + 0.008, y + h - 0.008], z + 0.0125));
}

function mini(put) {
  const c = cabinet(put, { w: 0.52, d: 0.62, h: 1.18, body: STEEL, radius: 0.012, legs: { h: 0.06, type: "castors", colour: DARK, inset: 0.06 } });
  put("#9aa0a6", (m) => [0.55, 0.56].forEach((y) => frontPatch(m, [-0.25, 0.25], [y, y + 0.004], c.front + 0.0015)));
  put("#2f6fd0", (m) => box(m, [-0.12, 0.18], [0.84, 1.06], [c.front, c.front + 0.016], 0.03));
  put("#3a3e42", (m) => frontPatch(m, [-0.1, 0.16], [0.86, 1.04], c.front + 0.0165));
  put("#c9ccd0", (m) => range(0.89, 1.0, 4).forEach((y) => frontPatch(m, [-0.08, 0.14], [y, y + 0.006], c.front + 0.017)));
  put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => frontPatch(m, [-0.1, 0.16], [0.86, 1.04], c.front + 0.02));
  put("steel", (m) => lathe(m, [[0.1, 0], [0.1, 0.03], [0.08, 0.035], [0.08, 0.02]], { segments: 36, place: along([0.03, 0.64, c.front], [0, 0, 1]) }));
  put("#3a3e42", (m) => lathe(m, [[0.08, 0.02], [0, 0.02]], { segments: 36, place: along([0.03, 0.64, c.front], [0, 0, 1]) }));
  screen(put, 0.03, 1.1, c.front, 0.12, 0.08);
  put("#7a8086", (m) => range(0.14, 0.4, 8).forEach((y) => frontPatch(m, [-0.24, -0.1], [y, y + 0.012], c.front + 0.0015)));
}

function pilot(put) {
  const c = cabinet(put, { w: 0.7, d: 0.7, h: 1.12, body: STEEL, radius: 0.01, legs: { h: 0.05, colour: DARK, inset: 0.06 } });
  put("#c4c8cc", (m) => box(m, [-0.32, 0.26], [0.32, 1.0], [c.front, c.front + 0.02], 0.012));
  put("#3a3e42", (m) => frontPatch(m, [-0.26, 0.12], [0.6, 0.98], c.front + 0.0205));
  put("#c9ccd0", (m) => range(0.64, 0.94, 5).forEach((y) => frontPatch(m, [-0.24, 0.1], [y, y + 0.008], c.front + 0.021)));
  put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => frontPatch(m, [-0.26, 0.12], [0.6, 0.98], c.front + 0.024));
  put("#2a2d31", (m) => [-0.27, 0.13].forEach((x) => box(m, [x - 0.012, x + 0.012], [0.6, 0.98], [c.front + 0.02, c.front + 0.03], 0.004)));
  put("steel", (m) => {
    box(m, [0.27, 0.3], [0.58, 0.78], [c.front + 0.02, c.front + 0.05], 0.008);
    rod(m, [0.285, 0.6, c.front + 0.05], [0.285, 0.76, c.front + 0.05], 0.01, 10);
  });
  screen(put, 0.2, 0.9, c.front + 0.02, 0.1, 0.08);
  put("#c8302a", (m) => lathe(m, [[0.01, 0], [0.01, 0.006], [0, 0.007]], { segments: 12, place: along([0.27, 1.06, c.front], [0, 0, 1]) }));
}

function triepic(put) {
  const c = cabinet(put, { w: 1.0, d: 0.6, h: 0.6, body: STEEL, radius: 0.012, legs: { h: 0.04, colour: DARK, inset: 0.06 } });
  put("#9aa0a6", (m) => range(0.1, 0.5, 8).forEach((y) => frontPatch(m, [-0.48, -0.32], [y, y + 0.012], c.front + 0.0015)));
  screen(put, -0.02, 0.44, c.front, 0.06, 0.1);
  put("#e6e8ea", (m) => box(m, [-0.5, 0.5], [c.top, c.top + 0.03], [-0.3, 0.3], 0.012));
  const top = c.top + 0.03;
  glassBox(put, [-0.46, -0.1], [top, top + 0.32], [-0.2, 0.18], { frame: "#dfe2e4", posts: "#9aa0a6", alpha: 0.22 });
  put("#c9ccd0", (m) => range(top + 0.05, top + 0.26, 4).forEach((y) => box(m, [-0.43, -0.13], [y, y + 0.008], [-0.17, 0.15], 0.004)));
  put({ ...MATERIALS.glass, alpha: 0.22 }, (m) => lathe(m, [[0.12, top], [0.12, top + 0.3]], { segments: 32, place: (p, n) => [[p[0] + 0.1, p[1], p[2] - 0.02], n] }));
  put("#c9ccd0", (m) => range(top + 0.04, top + 0.27, 6).forEach((y) => disc(m, 0.1, -0.02, 0.1, y, y + 0.006, 28)));
  put("steel", (m) => disc(m, 0.1, -0.02, 0.13, top + 0.3, top + 0.32, 32));
  put("steel", (m) => disc(m, 0.36, -0.05, 0.012, top, top + 0.46, 10));
  put("steel", (m) => disc(m, 0.36, -0.05, 0.05, top, top + 0.02, 20));
  put(DARK, (m) =>
    [top + 0.22, top + 0.38].forEach((y) =>
      range(0, 3, 4).forEach((i) => {
        const a = (i / 4) * TAU + 0.4;
        rod(m, [0.36, y, -0.05], [0.36 + Math.cos(a) * 0.08, y + 0.02, -0.05 + Math.sin(a) * 0.08], 0.008, 8);
        disc(m, 0.36 + Math.cos(a) * 0.08, -0.05 + Math.sin(a) * 0.08, 0.014, y, y + 0.05, 12);
      })
    )
  );
}

const BUILDERS = { mini, pilot, triepic };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.pilot)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
