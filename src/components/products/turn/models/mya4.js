// Radleys Mya 4 reaction station, drawn from the product photos: the dark
// grey housing with four positions in a row, each a white collar, a glass
// vessel, a capped lid and the tall aluminium air condenser; the control
// box behind, and the touch-screen terminal in front (screen left blank).
// Control options adds the laptop beside it (screen blank). Vessels and
// accessories: a group of the aluminium adapters with their glassware.
// No lettering, logos or readings.

import { box, collector, createMesh, describe, disc, frontPatch, lathe, MATERIALS, moveTo, placed, pose, roundFlask } from "./kit";

const HOUSING = { color: [0.24, 0.25, 0.26], shine: 30, spec: 0.25 };
const RED = { color: [0.8, 0.09, 0.1], shine: 40, spec: 0.3 };
const PTFE = { color: [0.94, 0.94, 0.95], shine: 18, spec: 0.12 };
const POSITIONS = [-0.5, -0.17, 0.17, 0.5];

function station(add, shiftX = 0) {
  const body = createMesh();
  box(body, [shiftX - 0.82, shiftX + 0.82], [0.02, 0.44], [-0.46, 0.44], 0.05);
  add(body, HOUSING);
  const feet = createMesh();
  box(feet, [shiftX - 0.78, shiftX + 0.78], [0, 0.02], [-0.42, 0.4], 0.04);
  add(feet, MATERIALS.black);
  const control = createMesh();
  box(control, [shiftX - 0.7, shiftX + 0.78], [0.44, 0.64], [-0.44, -0.26], 0.03);
  add(control, MATERIALS.black);
  const knobs = createMesh();
  POSITIONS.forEach((x) => lathe(knobs, [[0.03, 0], [0.03, 0.04], [0, 0.045]], { segments: 16, place: moveTo(shiftX + x + 0.1, 0.64, -0.35) }));
  add(knobs, RED);

  const collars = createMesh();
  const lids = createMesh();
  const caps = createMesh();
  const condensers = createMesh();
  POSITIONS.forEach((px) => {
    const x = shiftX + px;
    lathe(collars, [[0, 0.44], [0.13, 0.44], [0.13, 0.44], [0.13, 0.52], [0.13, 0.52], [0.115, 0.52]], { segments: 36, place: moveTo(x, 0, 0.1) });
    const vessel = createMesh();
    lathe(vessel, [[0.02, 0.45], [0.08, 0.47], [0.1, 0.52], [0.1, 0.66]], { segments: 32, place: moveTo(x, 0, 0.1) });
    lathe(vessel, [[0.025, 0.7], [0.025, 0.8]], { segments: 16, place: moveTo(x, 0, 0.1) });
    add(vessel, MATERIALS.glass);
    lathe(lids, [[0, 0.66], [0.11, 0.66], [0.11, 0.66], [0.11, 0.7], [0.11, 0.7], [0, 0.7]], { segments: 32, place: moveTo(x, 0, 0.1) });
    [
      [0.06, 0.05],
      [-0.06, 0.04],
    ].forEach(([dx, dz]) => disc(caps, x + dx, 0.1 + dz, 0.025, 0.7, 0.75, 14));
    lathe(condensers, [[0.025, 0.8], [0.05, 0.84], [0.075, 0.92], [0.08, 1.0], [0.072, 1.08], [0.05, 1.14], [0.025, 1.17], [0, 1.18]], { segments: 32, place: moveTo(x, 0, 0.1) });
  });
  add(collars, PTFE);
  add(lids, PTFE);
  add(caps, RED);
  add(condensers, MATERIALS.aluminium);
}

/** The touch-screen terminal standing in front, tilted back; its screen is left blank. */
function terminal(add, x, z) {
  const stand = createMesh();
  box(stand, [x - 0.24, x + 0.24], [0, 0.05], [z - 0.12, z + 0.1], 0.03);
  add(stand, MATERIALS.black);
  const frame = createMesh();
  placed(frame, pose({ x, y: 0.04, z, tiltX: -0.55 }), (mesh) => box(mesh, [-0.27, 0.27], [0, 0.3], [-0.02, 0.02], 0.02));
  add(frame, MATERIALS.black);
  const screen = createMesh();
  placed(screen, pose({ x, y: 0.04, z, tiltX: -0.55 }), (mesh) => frontPatch(mesh, [-0.24, 0.24], [0.03, 0.27], 0.0215));
  add(screen, MATERIALS.glossBlack);
}

function laptop(add, x, z) {
  const base = createMesh();
  box(base, [x - 0.32, x + 0.32], [0, 0.03], [z - 0.22, z + 0.22], 0.02);
  add(base, MATERIALS.graphite);
  const keys = createMesh();
  box(keys, [x - 0.27, x + 0.27], [0.03, 0.034], [z - 0.17, z + 0.04], 0.01);
  add(keys, MATERIALS.black);
  const lid = createMesh();
  placed(lid, pose({ x, y: 0.03, z: z - 0.21, tiltX: -0.22 }), (mesh) => box(mesh, [-0.32, 0.32], [0, 0.42], [-0.012, 0.012], 0.015));
  add(lid, MATERIALS.graphite);
  const screen = createMesh();
  placed(screen, pose({ x, y: 0.03, z: z - 0.21, tiltX: -0.22 }), (mesh) => frontPatch(mesh, [-0.29, 0.29], [0.03, 0.39], 0.0135));
  add(screen, MATERIALS.glossBlack);
}

function vessels() {
  const { parts, add } = collector();
  // [x, z, adapter radius, adapter height, what stands in it]
  const items = [
    [-0.62, 0.05, 0.16, 0.12, "jar"],
    [-0.3, -0.25, 0.15, 0.1, "tubes"],
    [0.02, -0.4, 0.16, 0.14, "tall"],
    [0.38, -0.25, 0.15, 0.12, "flask"],
    [0.68, 0.0, 0.14, 0.1, "vial"],
    [-0.32, 0.22, 0.14, 0.14, "jar"],
    [0.02, 0.0, 0.16, 0.12, "tubes"],
    [0.36, 0.22, 0.15, 0.12, "beaker"],
    [-0.02, 0.42, 0.17, 0.12, "caps"],
    [0.66, 0.42, 0.13, 0.1, "tubes"],
  ];
  const metal = createMesh();
  const glass = createMesh();
  const caps = createMesh();
  items.forEach(([x, z, r, h, kind]) => {
    lathe(metal, [[0, 0], [r, 0], [r, 0], [r, h], [r, h], [r - 0.03, h], [r - 0.03, h - 0.02], [0, h - 0.02]], { segments: 40, place: moveTo(x, 0, z) });
    if (kind === "jar") lathe(glass, [[r - 0.04, h], [r - 0.03, h + 0.16], [r - 0.06, h + 0.2], [r - 0.06, h + 0.24]], { segments: 32, place: moveTo(x, 0, z) });
    if (kind === "beaker") lathe(glass, [[r - 0.04, h], [r - 0.04, h + 0.18]], { segments: 32, place: moveTo(x, 0, z) });
    if (kind === "tall") lathe(glass, [[0.035, h], [0.035, h + 0.5]], { segments: 18, place: moveTo(x, 0, z) });
    if (kind === "flask") lathe(glass, roundFlask(h + 0.08, 0.1, 0.025, h + 0.3), { segments: 32, place: moveTo(x, 0, z) });
    if (kind === "vial") lathe(glass, [[0.025, h], [0.025, h + 0.2]], { segments: 14, place: moveTo(x, 0, z) });
    if (kind === "tubes")
      [0, 1, 2, 3].forEach((index) => {
        const angle = (index / 4) * Math.PI * 2 + 0.4;
        lathe(glass, [[0.028, h], [0.028, h + 0.22]], { segments: 14, place: moveTo(x + 0.07 * Math.cos(angle), 0, z + 0.07 * Math.sin(angle)) });
      });
    if (kind === "caps")
      [0, 1, 2, 3, 4, 5].forEach((index) => {
        const angle = (index / 6) * Math.PI * 2;
        disc(caps, x + 0.09 * Math.cos(angle), z + 0.09 * Math.sin(angle), 0.03, h, h + 0.05, 14);
      });
  });
  add(metal, MATERIALS.aluminium);
  add(caps, { color: [0.32, 0.22, 0.5], shine: 40, spec: 0.3 });
  add(glass, MATERIALS.glass);
  return describe(parts, { fill: 0.84 });
}

export default function build(variant = "station") {
  if (variant === "vessels") return vessels();
  const { parts, add } = collector();
  if (variant === "control") {
    station(add, 0.45);
    terminal(add, 0.65, 0.68);
    laptop(add, -0.95, 0.25);
  } else {
    station(add);
    terminal(add, 0.18, 0.68);
  }
  return describe(parts, { fill: 0.86 });
}
