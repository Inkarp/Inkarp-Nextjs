// Heidolph large-scale evaporation, drawn from the product photos.
// Hei-VAP Industrial: a white pedestal on a castor base carrying a cabinet:
// the receiving flask behind a glass front on the left, the condenser in a
// glass-panelled tower above it, a dark control strip (display left blank)
// and, on the right, the steel heating bath under a clear hood with the big
// evaporating flask in it. The Basic has the same layout with the bath and
// condenser open. Hei-VOLUME Distimatic Pro: a dark housing with steel
// sides, a dark glass front and two knobs with light rings.
// The backs are left plain; no lettering or logos. Units: 1 is about 500 mm.

import { along, box, collector, createMesh, describe, disc, frontPatch, lathe, MATERIALS, pose, rod, roundFlask, torus } from "./kit";

function industrial(open) {
  const { parts, add } = collector();

  // Castor base and pedestal.
  const base = createMesh();
  box(base, [-0.42, 0.62], [0.05, 0.09], [-0.36, 0.36], 0.03);
  box(base, [-0.05, 0.55], [0.09, 0.86], [-0.24, 0.2], 0.02);
  add(base, { color: [0.9, 0.9, 0.9], shine: 26, spec: 0.18 });
  const castors = createMesh();
  [
    [-0.36, -0.3],
    [0.56, -0.3],
    [-0.36, 0.3],
    [0.56, 0.3],
  ].forEach(([x, z]) => disc(castors, x, z, 0.035, 0, 0.05, 20));
  add(castors, MATERIALS.black);

  // The cabinet: receiving compartment, control strip, bath housing.
  const cabinet = createMesh();
  box(cabinet, [-0.75, -0.22], [0.86, 1.42], [-0.34, 0.32], 0.02);
  add(cabinet, MATERIALS.white);
  const strip = createMesh();
  box(strip, [-0.22, -0.06], [0.86, 1.5], [-0.3, 0.34], 0.015);
  add(strip, MATERIALS.graphite);
  const display = createMesh();
  frontPatch(display, [-0.2, -0.08], [1.22, 1.4], 0.3415);
  add(display, MATERIALS.glossBlack);
  const knob = createMesh();
  lathe(knob, [[0.035, 0], [0.035, 0.02], [0, 0.022]], { segments: 24, place: along([-0.14, 1.1, 0.34], [0, 0, 1]) });
  add(knob, MATERIALS.steel);
  const bath = createMesh();
  box(bath, [-0.06, 0.75], [0.86, open ? 1.2 : 1.24], [-0.34, 0.32], 0.02);
  add(bath, MATERIALS.aluminium);

  // Condenser tower over the receiving compartment: posts, and the condenser.
  const posts = createMesh();
  [
    [-0.74, -0.3],
    [-0.4, -0.3],
    [-0.74, 0.2],
    [-0.4, 0.2],
  ].forEach(([x, z]) => rod(posts, [x, 1.42, z], [x, 2.3, z], 0.012, 10));
  box(posts, [-0.75, -0.39], [2.28, 2.32], [-0.31, 0.21], 0.01);
  add(posts, MATERIALS.aluminium);

  const receiver = createMesh();
  lathe(receiver, roundFlask(1.08, 0.17, 0.035, 1.42), { segments: 40, place: (p, n) => [[p[0] - 0.49, p[1], p[2]], n] });
  add(receiver, MATERIALS.glass);
  const condenser = createMesh();
  lathe(condenser, [[0.035, 1.42], [0.035, 1.5], [0.11, 1.56], [0.11, 2.14], [0.06, 2.2], [0.03, 2.24]], { segments: 40, place: (p, n) => [[p[0] - 0.57, p[1], p[2] - 0.05], n] });
  add(condenser, MATERIALS.glass);
  const coil = createMesh();
  for (let turn = 0; turn < 16; turn += 1) torus(coil, 0.075, 0.01, { segments: 28, sides: 6, place: (p, n) => [[p[0] - 0.57, p[1] + 1.6 + turn * 0.033, p[2] - 0.05], n] });
  add(coil, MATERIALS.coil);
  if (!open) {
    const panes = createMesh();
    box(panes, [-0.75, -0.39], [1.42, 2.28], [-0.31, 0.21], 0.005);
    add(panes, { ...MATERIALS.glass, alpha: 0.1 });
    const door = createMesh();
    box(door, [-0.73, -0.24], [0.9, 1.38], [0.3, 0.33], 0.005);
    add(door, { ...MATERIALS.glass, alpha: 0.12 });
  }

  // The evaporating flask in the bath, under a clear hood on the Industrial.
  const flask = createMesh();
  lathe(flask, roundFlask(0, 0.22, 0.05, 0.36), { segments: 48, place: pose({ x: 0.38, y: open ? 1.3 : 1.28, tiltZ: 0.62 }) });
  add(flask, MATERIALS.glass);
  const drive = createMesh();
  lathe(drive, [[0.07, 0], [0.07, 0.16], [0.05, 0.18], [0, 0.18]], { segments: 28, place: along([0.0, 1.62, 0], [1, -0.25, 0]) });
  add(drive, MATERIALS.white);
  if (!open) {
    const hood = createMesh();
    lathe(hood, [[0.36, 0], [0.36, 0.14], [0.3, 0.26], [0.16, 0.31], [0, 0.32]], { segments: 48, place: (p, n) => [[p[0] * 1.05 + 0.345, p[1] + 1.24, p[2] * 0.85], n] });
    add(hood, { ...MATERIALS.glass, alpha: 0.12 });
  }
  return describe(parts, { fill: 0.86 });
}

function distimatic() {
  const { parts, add } = collector();
  const feet = createMesh();
  [
    [-0.28, -0.3],
    [0.28, -0.3],
    [-0.28, 0.28],
    [0.28, 0.28],
  ].forEach(([x, z]) => disc(feet, x, z, 0.03, 0, 0.03, 16));
  add(feet, MATERIALS.black);
  const body = createMesh();
  box(body, [-0.32, 0.32], [0.03, 0.98], [-0.38, 0.32], 0.04);
  add(body, MATERIALS.graphite);
  const sides = createMesh();
  box(sides, [-0.335, -0.32], [0.05, 0.96], [-0.36, 0.3], 0.005);
  box(sides, [0.32, 0.335], [0.05, 0.96], [-0.36, 0.3], 0.005);
  add(sides, MATERIALS.steel);
  const front = createMesh();
  frontPatch(front, [-0.27, 0.27], [0.5, 0.93], 0.3215);
  add(front, MATERIALS.glossBlack);
  const knobs = createMesh();
  const rings = createMesh();
  [-0.09, 0.09].forEach((x) => {
    lathe(knobs, [[0.055, 0], [0.055, 0.03], [0.05, 0.036], [0, 0.038]], { segments: 32, place: along([x, 0.42, 0.32], [0, 0, 1]) });
    torus(rings, 0.062, 0.006, { segments: 32, sides: 6, place: along([x, 0.42, 0.322], [0, 0, 1]) });
  });
  add(knobs, MATERIALS.steel);
  add(rings, { color: [0.55, 0.5, 1], shine: 60, spec: 0.5 });
  return describe(parts, { fill: 0.84 });
}

export default function build(variant = "industrial") {
  if (variant === "distimatic") return distimatic();
  return industrial(variant === "basic");
}
