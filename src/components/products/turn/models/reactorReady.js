// Radleys Reactor-Ready lab reactors, drawn from the product photos: a
// jacketed glass vessel held in a clamp ring between steel rods, its lid
// ports capped red, the overhead stirrer above (display left blank) and the
// black jacket hoses off to the side. Flex: one vessel on the round tray.
// Mini: a smaller vessel on taller rods. Filter: a bigger vessel with the
// filter flange at its foot. Duo: two vessels on the oval tray, an orange
// bar across the top. Pilot: the big vessel on a trolley frame. Custom: the
// vessel in a tube frame with orange joints. No lettering or readings.

import { along, box, collector, createMesh, curve, describe, disc, frontPatch, lathe, MATERIALS, moveTo, rod, torus, tube } from "./kit";

const RED = { color: [0.8, 0.09, 0.1], shine: 40, spec: 0.3 };
const BLUE = { color: [0.16, 0.56, 0.86], shine: 40, spec: 0.3 };
const LIQUID = { color: [0.96, 0.42, 0.08], shine: 80, spec: 0.5 };
const HOSE = { color: [0.1, 0.1, 0.11], shine: 30, spec: 0.25 };
const PTFE = { color: [0.94, 0.94, 0.95], shine: 18, spec: 0.12 };

/** An `add` that scales by `s` and moves to (x, y, z) first. */
function scaled(add, s, [x, y, z]) {
  return (mesh, material) => {
    for (let i = 0; i < mesh.positions.length; i += 3) {
      mesh.positions[i] = mesh.positions[i] * s + x;
      mesh.positions[i + 1] = mesh.positions[i + 1] * s + y;
      mesh.positions[i + 2] = mesh.positions[i + 2] * s + z;
    }
    add(mesh, material);
  };
}

/**
 * One reactor in its own units: vessel foot at y 0, lid at 0.66, stirrer
 * motor 1.05–1.45. `side` is where the hoses go (-1 left, 1 right).
 */
function reactor(add, { side = -1, filter = false, condenser = true } = {}) {
  const jacket = createMesh();
  lathe(jacket, [[0.035, 0], [0.13, 0.03], [0.22, 0.1], [0.265, 0.2], [0.265, 0.6], [0.275, 0.62]], { segments: 48 });
  add(jacket, MATERIALS.glass);
  const liquid = createMesh();
  lathe(liquid, [[0, 0.07], [0.12, 0.09], [0.2, 0.17], [0.215, 0.24], [0.215, 0.42], [0, 0.42]], { segments: 40 });
  add(liquid, LIQUID);

  const steel = createMesh();
  lathe(steel, [[0.27, 0.6], [0.3, 0.6], [0.3, 0.6], [0.3, 0.67], [0.3, 0.67], [0.26, 0.67]], { segments: 48 });
  torus(steel, 0.285, 0.022, { segments: 48, sides: 8, place: moveTo(0, 0.46, 0) });
  rod(steel, [0, 0.66, 0], [0, 1.06, 0], 0.012, 10);
  rod(steel, [0, 0.1, 0], [0, 0.66, 0], 0.012, 10);
  // The paddle at the foot of the shaft.
  box(steel, [-0.12, 0.12], [0.1, 0.16], [-0.008, 0.008], 0.004);
  if (filter) lathe(steel, [[0.05, -0.02], [0.2, -0.02], [0.2, -0.02], [0.2, 0.05], [0.2, 0.05], [0.12, 0.05]], { segments: 40 });
  add(steel, MATERIALS.steel);

  const valve = createMesh();
  lathe(valve, [[0.03, -0.16], [0.03, 0.01]], { segments: 16 });
  lathe(valve, [[0.02, 0], [0.02, 0.07]], { segments: 12, place: along([0, -0.1, 0], [1, 0, 0]) });
  add(valve, PTFE);

  const lid = createMesh();
  lathe(lid, [[0.26, 0.67], [0.22, 0.73], [0.12, 0.765], [0, 0.77]], { segments: 48 });
  const ports = [
    [0.14, -0.08],
    [-0.04, 0.16],
    [0.15, 0.12],
    [-0.15, -0.1],
  ];
  ports.forEach(([x, z]) => lathe(lid, [[0.03, 0.72], [0.03, 0.83]], { segments: 14, place: moveTo(x, 0, z) }));
  add(lid, MATERIALS.glass);
  const caps = createMesh();
  ports.slice(0, 3).forEach(([x, z]) => lathe(caps, [[0.042, 0.8], [0.042, 0.86], [0.035, 0.87], [0, 0.87]], { segments: 18, place: moveTo(x, 0, z) }));
  add(caps, RED);
  const blue = createMesh();
  lathe(blue, [[0.04, 0.8], [0.04, 0.86], [0, 0.86]], { segments: 16, place: moveTo(ports[3][0], 0, ports[3][1]) });
  add(blue, BLUE);

  if (condenser) {
    const glass = createMesh();
    const from = [-side * 0.04, 0.77, -0.02];
    const direction = [-side * 0.28, 1, 0];
    lathe(glass, [[0.028, 0], [0.028, 0.06], [0.055, 0.09], [0.055, 0.5], [0.03, 0.53], [0.03, 0.6]], { segments: 24, place: along(from, direction) });
    add(glass, MATERIALS.glass);
    const joint = createMesh();
    lathe(joint, [[0.04, 0], [0.04, 0.05]], { segments: 18, place: along(from, direction) });
    add(joint, RED);
  }

  // The overhead stirrer, its display left blank.
  const motor = createMesh();
  box(motor, [-0.08, 0.08], [1.08, 1.46], [-0.12, 0.08], 0.02);
  lathe(motor, [[0.045, 1.0], [0.045, 1.08]], { segments: 18 });
  add(motor, MATERIALS.graphite);
  const face = createMesh();
  frontPatch(face, [-0.055, 0.055], [1.3, 1.42], 0.0815);
  add(face, MATERIALS.glossBlack);
  const knob = createMesh();
  lathe(knob, [[0.028, 0], [0.028, 0.025], [0, 0.03]], { segments: 18, place: along([0, 1.18, 0.08], [0, 0, 1]) });
  add(knob, MATERIALS.steel);

  const hoses = createMesh();
  const s = side;
  tube(hoses, curve([[s * 0.26, 0.2, 0], [s * 0.42, 0.2, 0.02], [s * 0.6, 0.08, 0.06], [s * 0.64, -0.2, 0.08], [s * 0.6, -0.4, 0.06]]), 0.035, { sides: 12 });
  tube(hoses, curve([[s * 0.26, 0.52, 0], [s * 0.46, 0.54, -0.02], [s * 0.74, 0.36, 0.02], [s * 0.8, 0.0, 0.04], [s * 0.76, -0.38, 0.04]]), 0.035, { sides: 12 });
  add(hoses, HOSE);
}

function roundTray(add, radius) {
  const tray = createMesh();
  lathe(tray, [[0, 0.03], [radius - 0.04, 0.03], [radius, 0.05], [radius + 0.02, 0.09], [radius - 0.01, 0.095], [radius - 0.05, 0.06], [0, 0.06]], { segments: 64 });
  add(tray, MATERIALS.darkGrey);
  const feet = createMesh();
  [0, 1, 2].forEach((index) => {
    const angle = (index / 3) * Math.PI * 2 + Math.PI / 2;
    disc(feet, (radius - 0.06) * Math.cos(angle), (radius - 0.06) * Math.sin(angle), 0.04, 0, 0.03, 16);
  });
  add(feet, MATERIALS.steel);
}

/** Two back rods, the clamp arms to the ring at `ringY` and the motor arm at `motorY`. */
function rods(add, x, height, ringY, motorY, centreX = 0) {
  const mesh = createMesh();
  [-x, x].forEach((rx) => {
    rod(mesh, [centreX + rx, 0.06, -0.36], [centreX + rx, height, -0.36], 0.018, 14);
    rod(mesh, [centreX + rx * 0.9, ringY, -0.2], [centreX + rx, ringY, -0.36], 0.012, 10);
  });
  rod(mesh, [centreX - x, motorY, -0.36], [centreX + x, motorY, -0.36], 0.014, 10);
  rod(mesh, [centreX, motorY, -0.36], [centreX, motorY, -0.12], 0.014, 10);
  add(mesh, MATERIALS.steel);
}

function single({ size = 1, rodHeight = 2.05, filter = false } = {}) {
  const { parts, add } = collector();
  const tray = 0.62 * Math.max(1, size * 0.95);
  roundTray(add, tray);
  const foot = 0.46;
  reactor(scaled(add, size, [0, foot, 0]), { filter });
  rods(add, 0.34 * Math.max(1, size), rodHeight, foot + 0.46 * size, foot + 1.27 * size);
  return describe(parts, { fill: 0.86 });
}

function duo() {
  const { parts, add } = collector();
  const tray = createMesh();
  box(tray, [-1.05, 1.05], [0.03, 0.08], [-0.48, 0.42], 0.4);
  add(tray, MATERIALS.darkGrey);
  const feet = createMesh();
  [-0.8, 0.8].forEach((x) => [-0.3, 0.25].forEach((z) => disc(feet, x, z, 0.04, 0, 0.03, 16)));
  add(feet, MATERIALS.steel);
  const foot = 0.5;
  [-1, 1].forEach((side) => reactor(scaled(add, 0.92, [side * 0.48, foot, 0]), { side }));
  const frame = createMesh();
  [-0.12, 0.12].forEach((x) => rod(frame, [x, 0.08, -0.36], [x, 1.86, -0.36], 0.02, 14));
  [-1, 1].forEach((side) => {
    rod(frame, [side * 0.12, foot + 0.42, -0.36], [side * 0.3, foot + 0.42, -0.2], 0.012, 10);
    rod(frame, [side * 0.12, foot + 1.17, -0.36], [side * 0.48, foot + 1.17, -0.12], 0.014, 10);
  });
  add(frame, MATERIALS.steel);
  const bar = createMesh();
  box(bar, [-0.7, 0.7], [1.86, 1.92], [-0.42, -0.3], 0.02);
  add(bar, MATERIALS.orange);
  return describe(parts, { fill: 0.86 });
}

function pilot() {
  const { parts, add } = collector();
  const frame = createMesh();
  const posts = [
    [-0.5, -0.45],
    [0.5, -0.45],
    [-0.5, 0.45],
    [0.5, 0.45],
  ];
  posts.forEach(([x, z]) => rod(frame, [x, 0.12, z], [x, 1.1, z], 0.022, 12));
  [-0.3, 0.3].forEach((x) => rod(frame, [x, 0.12, -0.45], [x, 2.75, -0.45], 0.022, 12));
  [0.14, 1.1].forEach((y) => {
    rod(frame, [-0.5, y, -0.45], [0.5, y, -0.45], 0.016, 10);
    rod(frame, [-0.5, y, 0.45], [0.5, y, 0.45], 0.016, 10);
    rod(frame, [-0.5, y, -0.45], [-0.5, y, 0.45], 0.016, 10);
    rod(frame, [0.5, y, -0.45], [0.5, y, 0.45], 0.016, 10);
  });
  rod(frame, [-0.3, 2.45, -0.45], [0.3, 2.45, -0.45], 0.018, 10);
  rod(frame, [0, 2.45, -0.45], [0, 2.45, -0.2], 0.018, 10);
  add(frame, MATERIALS.steel);
  const castors = createMesh();
  posts.forEach(([x, z]) => {
    box(castors, [x - 0.03, x + 0.03], [0.06, 0.12], [z - 0.03, z + 0.03], 0.01);
    lathe(castors, [[0, 0], [0.05, 0], [0.05, 0], [0.05, 0.05], [0.05, 0.05], [0, 0.05]], { segments: 16, place: along([x - 0.025, 0.05, z], [1, 0, 0]) });
  });
  add(castors, MATERIALS.black);
  const shelf = createMesh();
  box(shelf, [-0.48, 0.48], [0.16, 0.19], [-0.43, 0.43], 0.02);
  add(shelf, MATERIALS.white);
  reactor(scaled(add, 1.5, [0, 0.9, 0]), { side: -1 });
  return describe(parts, { fill: 0.86 });
}

function custom() {
  const { parts, add } = collector();
  const frame = createMesh();
  const joints = createMesh();
  const [hx, hz] = [0.5, 0.42];
  const corners = [
    [-hx, -hz],
    [hx, -hz],
    [-hx, hz],
    [hx, hz],
  ];
  corners.forEach(([x, z]) => rod(frame, [x, 0.08, z], [x, 1.2, z], 0.02, 12));
  // The upper frame leans in to the stirrer.
  corners.forEach(([x, z]) => rod(frame, [x, 1.2, z], [x * 0.7, 2.0, z * 0.6], 0.02, 12));
  [0.12, 0.66, 1.2].forEach((y) => {
    rod(frame, [-hx, y, -hz], [hx, y, -hz], 0.018, 10);
    rod(frame, [-hx, y, hz], [hx, y, hz], 0.018, 10);
    rod(frame, [-hx, y, -hz], [-hx, y, hz], 0.018, 10);
    rod(frame, [hx, y, -hz], [hx, y, hz], 0.018, 10);
    corners.forEach(([x, z]) => box(joints, [x - 0.04, x + 0.04], [y - 0.04, y + 0.04], [z - 0.04, z + 0.04], 0.012));
  });
  rod(frame, [-hx * 0.7, 2.0, -hz * 0.6], [hx * 0.7, 2.0, -hz * 0.6], 0.018, 10);
  rod(frame, [-hx * 0.7, 2.0, hz * 0.6], [hx * 0.7, 2.0, hz * 0.6], 0.018, 10);
  rod(frame, [0, 2.0, -hz * 0.6], [0, 2.0, -0.12], 0.016, 10);
  [-hx, hx].forEach((x) => rod(frame, [x, 1.2, 0], [x * 0.56, 1.2, 0], 0.014, 10));
  corners.forEach(([x, z]) => box(joints, [x * 0.7 - 0.04, x * 0.7 + 0.04], [1.96, 2.04], [z * 0.6 - 0.04, z * 0.6 + 0.04], 0.012));
  add(frame, MATERIALS.steel);
  const feet = createMesh();
  corners.forEach(([x, z]) => lathe(feet, [[0, 0], [0.08, 0], [0.08, 0.02], [0.03, 0.09], [0, 0.09]], { segments: 24, place: moveTo(x, 0, z) }));
  add(feet, MATERIALS.orange);
  add(joints, MATERIALS.orange);
  reactor(scaled(add, 1, [0, 0.74, 0]), { side: -1 });
  return describe(parts, { fill: 0.86 });
}

const BUILDERS = {
  flex: () => single(),
  mini: () => single({ size: 0.72, rodHeight: 1.75 }),
  filter: () => single({ size: 1.2, rodHeight: 2.3, filter: true }),
  duo,
  pilot,
  custom,
};

export default function build(variant = "flex") {
  return (BUILDERS[variant] ?? BUILDERS.flex)();
}

