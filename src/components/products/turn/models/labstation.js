// LabStation-i, drawn from the product photos: the glovebox workstation
// (glazed chamber with two glove ports, red trim, on its stand, with the
// antechamber and control cabinet at the side) and the solvent
// purification system (grey cabinet, valve panel, pull-out shelf, yellow
// lower bay). The size configuration page has no key figures, so it has
// no model. No lettering, logos or readings.

import { cabinet, legs, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS } from "./kit";

const WHITE = "#eef0f1";
const RED = "#c8302a";
const DARK = "#1f2123";

function glovebox(put) {
  put(WHITE, (m) => {
    [-0.42, 0.42].forEach((x) => [-0.26, 0.26].forEach((z) => box(m, [x - 0.02, x + 0.02], [0.03, 0.72], [z - 0.02, z + 0.02], 0.004)));
    box(m, [-0.44, 0.44], [0.24, 0.27], [-0.28, 0.28], 0.006);
  });
  legs(put, [-0.46, 0.46], [-0.3, 0.3], { h: 0.03, colour: DARK, inset: 0.04 });
  put("#d9dcdf", (m) => box(m, [-0.46, 0.46], [0.72, 1.22], [-0.3, 0.3], 0.02));
  put(RED, (m) => box(m, [-0.462, 0.462], [1.19, 1.222], [0.27, 0.302], 0.006));
  put(RED, (m) => [-0.462, 0.442].forEach((x) => box(m, [x, x + 0.02], [0.72, 1.22], [0.28, 0.302], 0.004)));
  put("#3a3e42", (m) => frontPatch(m, [-0.42, 0.42], [0.76, 1.17], 0.301));
  put({ ...MATERIALS.glass, alpha: 0.26 }, (m) => frontPatch(m, [-0.44, 0.44], [0.74, 1.19], 0.31));
  [-0.18, 0.18].forEach((x) => {
    put(DARK, (m) => lathe(m, [[0.085, 0], [0.085, 0.03], [0.07, 0.03], [0.07, 0]], { segments: 32, place: along([x, 0.9, 0.3], [0, 0, 1]) }));
    put(DARK, (m) => lathe(m, [[0.07, 0], [0.06, 0.12], [0.05, 0.22], [0.035, 0.26], [0, 0.27]], { segments: 24, place: along([x, 0.9, 0.3], [0, 0, -1]) }));
  });
  put("#2f9d55", (m) => frontPatch(m, [0.3, 0.4], [1.13, 1.16], 0.311));
  const c = cabinet(put, { w: 0.34, d: 0.5, h: 0.62, at: [0.66, 0], body: WHITE, radius: 0.012, doors: [{ x: [-0.15, 0.15], y: [0.04, 0.58], colour: "#e6e8ea", handle: { type: "tab", x: 0.12, y: 0.32, len: 0.06, colour: "#9aa0a6" } }] });
  put(WHITE, (m) => lathe(m, [[0, 0], [0.12, 0], [0.12, 0.34], [0, 0.34]], { segments: 36, place: along([0.48, c.top + 0.14, -0.02], [1, 0, 0]) }));
  put("#c9ccd0", (m) => lathe(m, [[0.13, 0], [0.13, 0.03], [0, 0.03]], { segments: 36, place: along([0.82, c.top + 0.14, -0.02], [1, 0, 0]) }));
  put(WHITE, (m) => box(m, [0.52, 0.8], [c.top, c.top + 0.05], [-0.12, 0.08], 0.01));
  put(DARK, (m) => box(m, [0.58, 0.76], [c.top + 0.2, c.top + 0.32], [0.08, 0.1], 0.008));
  put("glossBlack", (m) => frontPatch(m, [0.59, 0.75], [c.top + 0.21, c.top + 0.31], 0.1005));
  put(DARK, (m) => box(m, [0.66, 0.7], [c.top + 0.14, c.top + 0.2], [0.06, 0.09], 0.006));
}

function sps(put) {
  const c = cabinet(put, { w: 0.5, d: 0.5, h: 0.92, body: "#d4d7da", radius: 0.01, legs: { h: 0.05, colour: DARK, inset: 0.04 } });
  put("#e6e8ea", (m) => frontPatch(m, [-0.23, 0.23], [0.62, 0.9], c.front + 0.0015));
  range(-0.18, 0.18, 5).forEach((x) =>
    [0.82, 0.7].forEach((y) => {
      put("steel", (m) => lathe(m, [[0.016, 0], [0.016, 0.014], [0, 0.016]], { segments: 16, place: along([x, c.lift + y, c.front], [0, 0, 1]) }));
      put(DARK, (m) => box(m, [x - 0.004, x + 0.004], [c.lift + y - 0.035, c.lift + y - 0.015], [c.front, c.front + 0.02], 0.002));
    })
  );
  put("#e6e8ea", (m) => box(m, [-0.24, 0.24], [c.lift + 0.56, c.lift + 0.58], [c.front - 0.02, c.front + 0.18], 0.006));
  put("#f2c400", (m) => box(m, [-0.23, 0.23], [c.lift + 0.04, c.lift + 0.52], [c.front, c.front + 0.012], 0.006));
  put("#c9a200", (m) => box(m, [-0.23, 0.23], [c.lift + 0.27, c.lift + 0.285], [c.front + 0.012, c.front + 0.016], 0.002));
  put("#3a3c3e", (m) => [-0.12, 0.12].forEach((x) => box(m, [x - 0.04, x + 0.04], [c.lift + 0.46, c.lift + 0.47], [c.front + 0.012, c.front + 0.022], 0.003)));
  put(DARK, (m) => box(m, [0.15, 0.23], [c.lift + 0.92, c.lift + 0.94], [-0.2, -0.1], 0.004));
  put("steel", (m) => disc(m, -0.15, -0.15, 0.012, c.top, c.top + 0.05, 10));
}

const BUILDERS = { glovebox, sps };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.glovebox)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
