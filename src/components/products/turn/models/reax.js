// Heidolph vortex mixers, drawn from the product photos. Reax top and Reax
// control: a round white base with a dark band, a black rubber cup on top,
// a dark switch window and a steel knob (a white dial on the control) at the
// front. Multi Reax: a long white base with a dark front panel (display left
// blank, a steel knob) carrying a black foam tube holder ring with notches.
// The backs are left plain; no lettering or scales. Units: 1 is about 250 mm.

import { along, box, collector, createMesh, describe, disc, frontPatch, lathe, MATERIALS, placed, pose, TAU } from "./kit";

function round(control) {
  const { parts, add } = collector();
  const feet = createMesh();
  [0, 1, 2].forEach((index) => {
    const angle = (index / 3) * TAU + Math.PI / 2;
    disc(feet, 0.22 * Math.cos(angle), 0.22 * Math.sin(angle), 0.03, 0, 0.02, 16);
  });
  add(feet, MATERIALS.rubber);
  const scale = control ? 0.9 : 1;
  const base = createMesh();
  lathe(base, [[0, 0.02], [0.28 * scale, 0.02], [0.3 * scale, 0.04], [0.3 * scale, 0.15], [0.29 * scale, 0.17]], { segments: 64 });
  add(base, MATERIALS.white);
  const band = createMesh();
  lathe(band, [[0.29 * scale, 0.17], [0.26 * scale, 0.2], [0.2 * scale, 0.215], [0, 0.218]], { segments: 64 });
  add(band, MATERIALS.darkGrey);
  const cup = createMesh();
  lathe(cup, [[0.13, 0.215], [0.13, 0.26], [0.115, 0.285], [0.06, 0.295], [0.03, 0.285], [0, 0.28]], { segments: 48 });
  add(cup, MATERIALS.rubber);
  const switchWindow = createMesh();
  box(switchWindow, [-0.15, -0.06], [0.07, 0.13], [0.24 * scale, 0.3 * scale + 0.004], 0.01);
  add(switchWindow, MATERIALS.glossBlack);
  const knob = createMesh();
  lathe(knob, [[0.055, 0], [0.055, 0.03], [0.05, 0.036], [0, 0.038]], { segments: 32, place: along([0.12, 0.1, 0.27 * scale], [0, 0, 1]) });
  add(knob, control ? MATERIALS.white : MATERIALS.steel);
  return describe(parts, { fill: 0.84 });
}

function multi() {
  const { parts, add } = collector();
  const base = createMesh();
  box(base, [-0.5, 0.5], [0, 0.11], [-0.36, 0.36], 0.12);
  add(base, MATERIALS.white);
  const mat = createMesh();
  box(mat, [-0.46, 0.46], [0.11, 0.118], [-0.32, 0.22], 0.1);
  add(mat, MATERIALS.darkGrey);
  const panel = createMesh();
  frontPatch(panel, [-0.3, 0.3], [0.025, 0.09], 0.3615);
  add(panel, MATERIALS.graphite);
  const display = createMesh();
  frontPatch(display, [-0.18, -0.06], [0.035, 0.08], 0.3625);
  add(display, MATERIALS.glossBlack);
  const knob = createMesh();
  lathe(knob, [[0.04, 0], [0.04, 0.025], [0, 0.028]], { segments: 28, place: along([0.2, 0.058, 0.36], [0, 0, 1]) });
  add(knob, MATERIALS.steel);

  // The foam holder: a thick ring with notches round its rim.
  const holder = createMesh();
  lathe(holder, [[0.17, 0.118], [0.3, 0.118], [0.3, 0.118], [0.3, 0.26], [0.3, 0.26], [0.17, 0.26], [0.17, 0.26], [0.17, 0.118]], { segments: 64, place: (p, n) => [[p[0], p[1], p[2] - 0.05], n] });
  for (let index = 0; index < 10; index += 1) {
    placed(holder, pose({ z: -0.05, turnY: (index / 10) * TAU }), (mesh) => box(mesh, [0.28, 0.37], [0.118, 0.26], [-0.04, 0.04], 0.008));
  }
  add(holder, MATERIALS.rubber);
  return describe(parts, { fill: 0.84 });
}

export default function build(variant = "top") {
  if (variant === "multi") return multi();
  return round(variant === "control");
}
