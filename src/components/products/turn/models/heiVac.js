// Heidolph Hei-VAC vacuum pumps, drawn from the product photos. Valve
// control: an upright pale-grey pump body on a white tubular stand, black
// fittings on top and the vacuum controller on an arm. Valve tec: a white
// ribbed motor beside a grey pump head on a low frame. Vario station and
// Vario control: a ribbed grey body with a fan grille at the side and a
// black hose fitting, the station with its white controller on top (display
// left blank, a knob and keys). The backs are left plain; no lettering or
// logos. Units: 1 is about 250 mm.

import { along, box, collector, createMesh, describe, disc, frontPatch, lathe, MATERIALS, rod } from "./kit";

const GREY = { color: [0.72, 0.73, 0.74], shine: 40, spec: 0.35 };

function fittings(add, points) {
  const mesh = createMesh();
  points.forEach(([x, y, z, dir]) => lathe(mesh, [[0.04, 0], [0.04, 0.05], [0.025, 0.055], [0.025, 0.1], [0.018, 0.105], [0, 0.106]], { segments: 24, place: along([x, y, z], dir) }));
  add(mesh, MATERIALS.black);
}

function valveControl() {
  const { parts, add } = collector();
  const stand = createMesh();
  rod(stand, [-0.32, 0.03, -0.3], [-0.32, 0.03, 0.3], 0.02, 12);
  rod(stand, [0.32, 0.03, -0.3], [0.32, 0.03, 0.3], 0.02, 12);
  rod(stand, [-0.32, 0.03, 0], [0.32, 0.03, 0], 0.02, 12);
  [-0.32, 0.32].forEach((x) => rod(stand, [x, 0.03, 0], [x, 0.16, 0], 0.02, 12));
  add(stand, MATERIALS.white);
  const body = createMesh();
  box(body, [-0.3, 0.3], [0.16, 0.66], [-0.27, 0.27], 0.03);
  box(body, [-0.28, 0.28], [0.67, 1.1], [-0.25, 0.25], 0.03);
  add(body, GREY);
  const seam = createMesh();
  box(seam, [-0.302, 0.302], [0.655, 0.675], [-0.272, 0.272], 0.03);
  add(seam, MATERIALS.darkGrey);
  fittings(add, [
    [0, 1.1, 0, [0, 1, 0]],
    [0.1, 1.1, -0.1, [0, 1, 0]],
  ]);
  // The controller on its arm, at the top right.
  const arm = createMesh();
  rod(arm, [0.3, 0.9, 0], [0.42, 0.9, 0], 0.018, 12);
  rod(arm, [0.42, 0.9, 0], [0.42, 1.3, 0], 0.018, 12);
  box(arm, [0.36, 0.52], [1.25, 1.42], [-0.06, 0.06], 0.02);
  add(arm, MATERIALS.white);
  const display = createMesh();
  frontPatch(display, [0.38, 0.5], [1.3, 1.39], 0.0615);
  add(display, MATERIALS.glossBlack);
  return describe(parts, { fill: 0.86 });
}

function valveTec() {
  const { parts, add } = collector();
  const frame = createMesh();
  box(frame, [-0.45, 0.45], [0.03, 0.07], [-0.24, 0.24], 0.03);
  [-0.38, 0.38].forEach((x) => [-0.18, 0.18].forEach((z) => disc(frame, x, z, 0.03, 0, 0.03, 16)));
  add(frame, MATERIALS.aluminium);
  const motor = createMesh();
  lathe(motor, [[0, 0], [0.18, 0], [0.2, 0.02], [0.2, 0.42], [0.19, 0.44], [0, 0.44]], { segments: 40, place: along([-0.5, 0.3, 0], [1, 0, 0]) });
  add(motor, MATERIALS.white);
  const ribs = createMesh();
  for (let index = 0; index < 8; index += 1) lathe(ribs, [[0.205, 0], [0.205, 0.02]], { segments: 40, place: along([-0.46 + index * 0.05, 0.3, 0], [1, 0, 0]) });
  add(ribs, { color: [0.82, 0.82, 0.82], shine: 30, spec: 0.2 });
  const head = createMesh();
  box(head, [-0.06, 0.45], [0.07, 0.5], [-0.2, 0.2], 0.04);
  add(head, GREY);
  fittings(add, [
    [0.15, 0.5, -0.06, [0, 1, 0]],
    [0.3, 0.5, 0.06, [0, 1, 0]],
  ]);
  return describe(parts, { fill: 0.84 });
}

function vario(station) {
  const { parts, add } = collector();
  const feet = createMesh();
  [-0.28, 0.28].forEach((x) => [-0.22, 0.22].forEach((z) => disc(feet, x, z, 0.03, 0, 0.03, 16)));
  add(feet, MATERIALS.rubber);
  const body = createMesh();
  box(body, [-0.34, 0.3], [0.03, 0.56], [-0.27, 0.27], 0.03);
  add(body, GREY);
  const ribs = createMesh();
  for (let index = 0; index < 7; index += 1) {
    const y = 0.09 + index * 0.065;
    box(ribs, [-0.35, 0.31], [y, y + 0.022], [-0.28, 0.28], 0.03);
  }
  add(ribs, { color: [0.66, 0.67, 0.68], shine: 40, spec: 0.35 });
  const fan = createMesh();
  box(fan, [0.3, 0.42], [0.06, 0.53], [-0.24, 0.24], 0.03);
  add(fan, MATERIALS.white);
  const grille = createMesh();
  for (let index = 0; index < 9; index += 1) {
    const y = 0.1 + index * 0.045;
    box(grille, [0.42, 0.425], [y, y + 0.02], [-0.2, 0.2], 0.004);
  }
  add(grille, MATERIALS.darkGrey);
  fittings(add, [[-0.34, 0.36, 0, [-1, 0, 0]]]);
  if (station) {
    const controller = createMesh();
    box(controller, [-0.3, 0.2], [0.58, 0.95], [-0.16, 0.18], 0.06);
    add(controller, MATERIALS.white);
    const display = createMesh();
    frontPatch(display, [-0.24, 0.06], [0.66, 0.9], 0.1815);
    add(display, MATERIALS.glossBlack);
    const keys = createMesh();
    [0.86, 0.79, 0.72].forEach((y) => box(keys, [0.1, 0.17], [y - 0.025, y + 0.025], [0.17, 0.19], 0.01));
    add(keys, MATERIALS.orange);
    const knob = createMesh();
    lathe(knob, [[0.04, 0], [0.04, 0.03], [0, 0.034]], { segments: 24, place: along([-0.2, 0.62, 0.18], [0, 0, 1]) });
    add(knob, MATERIALS.black);
    const stem = createMesh();
    box(stem, [-0.1, 0.0], [0.56, 0.6], [-0.08, 0.08], 0.01);
    add(stem, MATERIALS.darkGrey);
  }
  return describe(parts, { fill: 0.84 });
}

export default function build(variant = "varioControl") {
  if (variant === "valveControl") return valveControl();
  if (variant === "valveTec") return valveTec();
  return vario(variant === "varioStation");
}
