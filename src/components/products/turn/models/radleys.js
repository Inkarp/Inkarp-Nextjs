// Radleys benchtop systems, drawn from the product photos. Most stand on the
// orange Radleys stirring hotplate (sloping front panel, display left blank,
// a green key, orange knobs) with what the photo shows on top of it: the
// Findenser on a heating block, a Heat-On block, the blue Cool-It bowl, the
// StarFish block, the Greenhouse glass vessel and lid (the Blowdown with its
// condenser), the Tornado stack under its overhead stirrer, the Carousel 6
// Plus flasks. Also the Carousel stirring hotplate itself (steel knobs on
// its front), the Carousel and Greenhouse work-up racks, the Storm and the
// Breeze. Backs are left plain; no lettering, logos or readings.
// Units: the hotplate is 1.12 wide, as in carousel12Plus.js.

import { along, block, box, collector, createMesh, curve, describe, disc, frontPatch, lathe, MATERIALS, moveTo, rod, roundFlask, slopedBody, TAU, torus, tube } from "./kit";

const BODY = slopedBody({ halfX: 0.56, back: -0.5, front: 0.66, radius: 0.12, top: 0.2, crease: 0.18, frontTop: 0.105 });
const PLATE_TOP = 0.226;
const BLUE = { color: [0.12, 0.52, 0.86], shine: 40, spec: 0.3 };
const PTFE = { color: [0.94, 0.94, 0.95], shine: 18, spec: 0.12 };
const RED = { color: [0.78, 0.08, 0.1], shine: 40, spec: 0.3 };

// The orange hotplate with its black plate on top; returns the plate's top.
function hotplate(add, knobs = 2) {
  const feet = createMesh();
  block(feet, BODY.outline(0.03), 0, () => 0.035);
  add(feet, MATERIALS.black);
  const body = createMesh();
  block(body, BODY.outline(), 0.035, BODY.topAt, BODY.split);
  add(body, MATERIALS.orange);
  const display = createMesh();
  BODY.patch(display, [-0.4, -0.12], [0.36, 0.5]);
  add(display, MATERIALS.glossBlack);
  const key = createMesh();
  lathe(key, [[0.026, 0], [0.026, 0.012], [0, 0.015]], { segments: 20, place: BODY.onPanel(-0.26, 0.6) });
  add(key, MATERIALS.green);
  const dials = createMesh();
  (knobs === 2 ? [-0.02, 0.36] : [0.36]).forEach((x) => lathe(dials, [[0.075, 0], [0.075, 0.05], [0.07, 0.062], [0, 0.065]], { segments: 36, place: BODY.onPanel(x, 0.47) }));
  add(dials, { color: [0.86, 0.4, 0.1], shine: 50, spec: 0.35 });
  const plate = createMesh();
  lathe(plate, [[0.405, 0.2], [0.405, 0.224], [0.405, 0.224], [0.396, 0.226], [0, 0.226]], { segments: 64 });
  add(plate, { color: [0.11, 0.11, 0.12], shine: 60, spec: 0.5 });
  return PLATE_TOP;
}

// A retort stand rod at the back with a clamp arm reaching to (x, y, z).
function stand(add, height, clampTo) {
  const mesh = createMesh();
  rod(mesh, [0.3, 0.2, -0.38], [0.3, height, -0.38], 0.016, 14);
  if (clampTo) {
    rod(mesh, [0.3, clampTo[1], -0.38], clampTo, 0.012, 10);
    box(mesh, [0.27, 0.33], [clampTo[1] - 0.03, clampTo[1] + 0.03], [-0.41, -0.35], 0.008);
  }
  add(mesh, MATERIALS.steel);
}

function flask(add, y, radius, neckTop, x = 0, z = 0) {
  const mesh = createMesh();
  lathe(mesh, roundFlask(y, radius, radius * 0.22, neckTop), { segments: 40, place: moveTo(x, 0, z) });
  add(mesh, MATERIALS.glass);
}

function stirringHotplate() {
  const { parts, add } = collector();
  const base = createMesh();
  box(base, [-0.54, 0.54], [0, 0.07], [-0.48, 0.5], 0.06);
  add(base, MATERIALS.black);
  const body = createMesh();
  box(body, [-0.56, 0.56], [0.07, 0.36], [-0.5, 0.55], 0.08);
  add(body, MATERIALS.orange);
  const display = createMesh();
  frontPatch(display, [-0.22, 0.2], [0.18, 0.3], 0.5515);
  add(display, MATERIALS.glossBlack);
  const knobs = createMesh();
  [-0.37, 0.37].forEach((x) => {
    lathe(knobs, [[0.12, 0], [0.12, 0.02], [0.105, 0.025], [0.105, 0.08], [0.1, 0.09], [0, 0.092]], { segments: 40, place: along([x, 0.22, 0.55], [0, 0, 1]) });
  });
  add(knobs, MATERIALS.steel);
  const glow = createMesh();
  torus(glow, 0.125, 0.008, { segments: 40, sides: 6, place: along([0.37, 0.22, 0.552], [0, 0, 1]) });
  add(glow, { color: [0.85, 0.9, 1], shine: 60, spec: 0.5 });
  const key = createMesh();
  lathe(key, [[0.025, 0], [0.025, 0.01], [0, 0.012]], { segments: 20, place: along([0.3, 0.32, 0.55], [0, 0, 1]) });
  add(key, MATERIALS.green);
  const plate = createMesh();
  lathe(plate, [[0.4, 0.36], [0.4, 0.375], [0.4, 0.375], [0.45, 0.38], [0.45, 0.41], [0.44, 0.418], [0, 0.418]], { segments: 64 });
  add(plate, { color: [0.12, 0.12, 0.13], shine: 60, spec: 0.5 });
  return describe(parts, { fill: 0.84 });
}

function findenser() {
  const { parts, add } = collector();
  const top = hotplate(add);
  const block2 = createMesh();
  lathe(block2, [[0, top], [0.3, top], [0.3, top + 0.12], [0.2, top + 0.13], [0.17, top + 0.06], [0, top + 0.06]], { segments: 48 });
  add(block2, MATERIALS.graphite);
  flask(add, top + 0.17, 0.15, top + 0.42);
  const condenser = createMesh();
  lathe(condenser, [[0.035, top + 0.42], [0.07, top + 0.46], [0.07, top + 0.9], [0.04, top + 0.93], [0.04, top + 0.98]], { segments: 32 });
  add(condenser, MATERIALS.graphite);
  const bands = createMesh();
  [top + 0.5, top + 0.62, top + 0.74, top + 0.86].forEach((y) => lathe(bands, [[0.072, y], [0.072, y + 0.025]], { segments: 32 }));
  add(bands, MATERIALS.steel);
  stand(add, 1.3, [0, top + 0.7, -0.07]);
  return describe(parts, { fill: 0.86 });
}

function heatOn() {
  const { parts, add } = collector();
  const top = hotplate(add);
  const block2 = createMesh();
  lathe(block2, [[0, top], [0.42, top], [0.42, top + 0.05], [0.42, top + 0.05], [0.3, top + 0.06], [0.3, top + 0.2], [0.26, top + 0.21], [0.18, top + 0.12], [0, top + 0.1]], { segments: 56 });
  add(block2, MATERIALS.graphite);
  flask(add, top + 0.27, 0.19, top + 0.6);
  stand(add, 1.25, [0, top + 0.56, -0.05]);
  const knobs = createMesh();
  [0.18, -0.12].forEach((x) => lathe(knobs, [[0.02, 0], [0.02, 0.04], [0, 0.045]], { segments: 14, place: along([x, top + 0.56, -0.2], [0, 0, 1]) }));
  add(knobs, BLUE);
  return describe(parts, { fill: 0.86 });
}

function coolIt() {
  const { parts, add } = collector();
  const top = hotplate(add);
  const bowl = createMesh();
  lathe(
    bowl,
    [[0, top], [0.5, top], [0.5, top + 0.04], [0.5, top + 0.04], [0.36, top + 0.06], [0.38, top + 0.3], [0.42, top + 0.42], [0.44, top + 0.44], [0.4, top + 0.45], [0.36, top + 0.32], [0.33, top + 0.1], [0, top + 0.1]],
    { segments: 64 }
  );
  add(bowl, BLUE);
  const lid = createMesh();
  lathe(lid, [[0.38, top + 0.45], [0.36, top + 0.5], [0.2, top + 0.55], [0.08, top + 0.56], [0.08, top + 0.6]], { segments: 48 });
  add(lid, BLUE);
  stand(add, 1.55, [0, top + 0.82, -0.05]);
  const neck = createMesh();
  lathe(neck, [[0.04, top + 0.55], [0.04, top + 0.8]], { segments: 20 });
  add(neck, MATERIALS.glass);
  return describe(parts, { fill: 0.86 });
}

function starfish() {
  const { parts, add } = collector();
  const top = hotplate(add);
  const sectors = createMesh();
  for (let index = 0; index < 5; index += 1) {
    const from = (index / 5) * TAU + 0.025;
    const to = ((index + 1) / 5) * TAU - 0.025;
    lathe(sectors, [[0.16, top], [0.62, top], [0.62, top], [0.62, top + 0.08], [0.62, top + 0.08], [0.16, top + 0.08], [0.16, top + 0.08], [0.16, top]], { segments: 12, from, to });
  }
  add(sectors, MATERIALS.aluminium);
  const vials = createMesh();
  const caps = createMesh();
  for (let index = 0; index < 5; index += 1) {
    for (let slot = 0; slot < 5; slot += 1) {
      const angle = (index / 5) * TAU + 0.25 + slot * 0.16;
      [0.32, 0.5].forEach((radius, row) => {
        if (row === 0 && slot % 2) return;
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);
        lathe(vials, [[0.028, top + 0.08], [0.028, top + 0.17]], { segments: 14, place: moveTo(x, 0, z) });
        disc(caps, x, z, 0.032, top + 0.17, top + 0.21, 14);
      });
    }
  }
  add(caps, MATERIALS.black);
  add(vials, MATERIALS.glass);
  flask(add, top + 0.24, 0.16, top + 0.58);
  return describe(parts, { fill: 0.84 });
}

function greenhouse(blowdown) {
  const { parts, add } = collector();
  const top = hotplate(add);
  const vials = createMesh();
  for (let ix = -2; ix <= 2; ix += 1) {
    for (let iz = -2; iz <= 2; iz += 1) {
      if (Math.hypot(ix, iz) > 2.3) continue;
      lathe(vials, [[0.03, top + 0.03], [0.03, top + 0.25]], { segments: 14, place: moveTo(ix * 0.1, 0, iz * 0.1) });
    }
  }
  add(vials, { ...MATERIALS.glass, alpha: 0.28 });
  const vessel = createMesh();
  lathe(vessel, [[0.34, top], [0.34, top + 0.38]], { segments: 56 });
  add(vessel, MATERIALS.glass);
  const lid = createMesh();
  lathe(lid, [[0, top + 0.38], [0.36, top + 0.38], [0.36, top + 0.43], [0.33, top + 0.45], [0, top + 0.45]], { segments: 56 });
  add(lid, MATERIALS.steel);
  const fittings = createMesh();
  [
    [-0.15, -0.1],
    [0.12, -0.14],
    [0.05, 0.15],
    [-0.12, 0.12],
  ].forEach(([x, z]) => disc(fittings, x, z, 0.035, top + 0.45, top + 0.52, 18));
  add(fittings, MATERIALS.aluminium);
  const probe = createMesh();
  tube(probe, curve([[0.0, top + 0.45, 0], [0, top + 0.75, 0], [0.04, top + 0.95, 0], [0.12, top + 1.0, 0], [0.18, top + 0.9, 0]]), 0.008, { sides: 8 });
  add(probe, MATERIALS.black);
  if (blowdown) {
    const column = createMesh();
    rod(column, [-0.75, 0, -0.1], [-0.75, 1.3, -0.1], 0.016, 12);
    disc(column, -0.75, -0.1, 0.14, 0, 0.03, 24);
    add(column, MATERIALS.steel);
    const condenser = createMesh();
    lathe(condenser, [[0.03, 0.5], [0.09, 0.62], [0.06, 0.72], [0.1, 0.84], [0.06, 0.94], [0.1, 1.06], [0.05, 1.16], [0.03, 1.22]], { segments: 32, place: moveTo(-0.6, 0, 0.05) });
    add(condenser, MATERIALS.glass);
    const hose = createMesh();
    tube(hose, curve([[0.15, top + 0.52, -0.14], [0.1, top + 0.9, -0.1], [-0.3, 1.25, 0], [-0.6, 1.24, 0.05]]), 0.014, { sides: 10 });
    add(hose, { ...MATERIALS.glass, alpha: 0.3 });
  }
  return describe(parts, { fill: 0.86 });
}

function tornado() {
  const { parts, add } = collector();
  const top = hotplate(add, 1);
  const tray = createMesh();
  disc(tray, 0, 0, 0.48, top, top + 0.03, 56);
  add(tray, MATERIALS.black);
  const decks = createMesh();
  [top + 0.2, top + 0.45, top + 0.7].forEach((y) => lathe(decks, [[0, y], [0.36, y], [0.36, y + 0.04], [0, y + 0.04]], { segments: 48 }));
  add(decks, MATERIALS.aluminium);
  const tubes = createMesh();
  const caps = createMesh();
  [top + 0.03, top + 0.24, top + 0.49].forEach((y) => {
    for (let index = 0; index < 10; index += 1) {
      const angle = (index / 10) * TAU;
      const [x, z] = [0.28 * Math.cos(angle), 0.28 * Math.sin(angle)];
      lathe(tubes, [[0.04, y], [0.04, y + 0.15]], { segments: 14, place: moveTo(x, 0, z) });
      disc(caps, x, z, 0.045, y + 0.15, y + 0.18, 14);
    }
  });
  add(caps, RED);
  add(tubes, MATERIALS.glass);
  const shaft = createMesh();
  rod(shaft, [0, top, 0], [0, top + 1.05, 0], 0.03, 16);
  add(shaft, MATERIALS.steel);
  const coupler = createMesh();
  lathe(coupler, [[0.06, top + 0.95], [0.06, top + 1.0], [0.07, top + 1.0], [0.07, top + 1.03]], { segments: 24 });
  add(coupler, MATERIALS.orange);
  // The overhead stirrer on top.
  const motor = createMesh();
  box(motor, [-0.12, 0.12], [top + 1.05, top + 1.6], [-0.18, 0.1], 0.03);
  add(motor, MATERIALS.graphite);
  const face = createMesh();
  box(face, [-0.11, 0.11], [top + 1.07, top + 1.58], [0.09, 0.12], 0.02);
  add(face, MATERIALS.black);
  const display = createMesh();
  frontPatch(display, [-0.08, 0.08], [top + 1.38, top + 1.54], 0.1215);
  add(display, MATERIALS.glossBlack);
  return describe(parts, { fill: 0.86 });
}

function carousel6() {
  const { parts, add } = collector();
  const top = hotplate(add);
  const tray = createMesh();
  lathe(tray, [[0, top], [0.58, top], [0.62, top + 0.03], [0.6, top + 0.06], [0.5, top + 0.06], [0, top + 0.05]], { segments: 64 });
  add(tray, { color: [0.2, 0.2, 0.21], shine: 50, spec: 0.4 });
  const joints = createMesh();
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * TAU + Math.PI / 6;
    const [x, z] = [0.33 * Math.cos(angle), 0.33 * Math.sin(angle)];
    flask(add, top + 0.2, 0.15, top + 0.48, x, z);
    lathe(joints, [[0.05, top + 0.44], [0.05, top + 0.52], [0.045, top + 0.53]], { segments: 20, place: moveTo(x, 0, z) });
  }
  add(joints, RED);
  const post = createMesh();
  rod(post, [0, top + 0.05, 0], [0, top + 0.58, 0], 0.03, 16);
  add(post, MATERIALS.black);
  const head = createMesh();
  lathe(head, [[0, top + 0.53], [0.48, top + 0.53], [0.5, top + 0.56], [0.5, top + 0.62], [0.46, top + 0.65], [0, top + 0.66]], { segments: 64 });
  add(head, MATERIALS.aluminium);
  const caps = createMesh();
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * TAU + Math.PI / 6;
    disc(caps, 0.33 * Math.cos(angle), 0.33 * Math.sin(angle), 0.06, top + 0.65, top + 0.75, 20);
  }
  add(caps, PTFE);
  return describe(parts, { fill: 0.84 });
}

function carouselWorkUp() {
  const { parts, add } = collector();
  const posts = createMesh();
  [-0.36, 0.36].forEach((x) => [-0.2, 0.2].forEach((z) => rod(posts, [x, 0, z], [x, 1.02, z], 0.022, 12)));
  add(posts, MATERIALS.aluminium);
  // The carrying handle on top.
  const handle = createMesh();
  [-0.22, 0.22].forEach((x) => rod(handle, [x, 1.02, 0], [x, 1.2, 0], 0.025, 12));
  rod(handle, [-0.24, 1.21, 0], [0.24, 1.21, 0], 0.03, 14);
  add(handle, { color: [0.62, 0.63, 0.65], shine: 30, spec: 0.25 });
  const shelves = createMesh();
  [0.04, 0.42, 0.78, 0.98].forEach((y) => box(shelves, [-0.4, 0.4], [y, y + 0.04], [-0.24, 0.24], 0.02));
  add(shelves, { color: [0.86, 0.88, 0.9], shine: 60, spec: 0.5, alpha: 0.55, glass: true });
  const tubesMesh = createMesh();
  const caps = createMesh();
  for (let ix = 0; ix < 6; ix += 1) {
    for (let iz = 0; iz < 2; iz += 1) {
      const [x, z] = [-0.25 + ix * 0.1, -0.06 + iz * 0.12];
      lathe(tubesMesh, [[0.035, 0.42], [0.035, 1.02]], { segments: 14, place: moveTo(x, 0, z) });
      disc(caps, x, z, 0.04, 1.02, 1.07, 14);
      lathe(tubesMesh, [[0.03, 0.07], [0.03, 0.36]], { segments: 14, place: moveTo(x, 0, z) });
    }
  }
  add(caps, PTFE);
  add(tubesMesh, MATERIALS.glass);
  return describe(parts, { fill: 0.86 });
}

function greenhouseWorkUp() {
  const { parts, add } = collector();
  const base = createMesh();
  box(base, [-0.42, 0.42], [0, 0.04], [-0.3, 0.3], 0.03);
  add(base, PTFE);
  const rods = createMesh();
  [-0.36, 0.36].forEach((x) => [-0.24, 0.24].forEach((z) => rod(rods, [x, 0.04, z], [x, 1.05, z], 0.014, 12)));
  add(rods, MATERIALS.steel);
  const blocks = createMesh();
  box(blocks, [-0.34, 0.34], [0.32, 0.4], [-0.22, 0.22], 0.02);
  box(blocks, [-0.34, 0.34], [0.72, 0.8], [-0.22, 0.22], 0.02);
  add(blocks, PTFE);
  const columns = createMesh();
  for (let ix = 0; ix < 6; ix += 1) {
    for (let iz = 0; iz < 4; iz += 1) {
      const [x, z] = [-0.25 + ix * 0.1, -0.15 + iz * 0.1];
      lathe(columns, [[0.03, 0.8], [0.03, 1.0]], { segments: 12, place: moveTo(x, 0, z) });
      lathe(columns, [[0.03, 0.4], [0.03, 0.6]], { segments: 12, place: moveTo(x, 0, z) });
      lathe(columns, [[0.025, 0.04], [0.025, 0.22]], { segments: 12, place: moveTo(x, 0, z) });
    }
  }
  add(columns, { ...MATERIALS.glass, alpha: 0.3 });
  return describe(parts, { fill: 0.86 });
}

function storm() {
  const { parts, add } = collector();
  const feet = createMesh();
  [0, 1, 2, 3].forEach((index) => disc(feet, 0.48 * Math.cos((index / 4) * TAU + 0.78), 0.48 * Math.sin((index / 4) * TAU + 0.78), 0.04, 0, 0.03, 16));
  add(feet, MATERIALS.rubber);
  const body = createMesh();
  lathe(body, [[0, 0.03], [0.6, 0.03], [0.62, 0.05], [0.62, 0.46]], { segments: 72 });
  add(body, MATERIALS.aluminium);
  const ring = createMesh();
  lathe(ring, [[0.62, 0.46], [0.63, 0.47], [0.63, 0.5], [0.62, 0.51], [0.48, 0.51], [0.48, 0.47]], { segments: 72 });
  add(ring, MATERIALS.graphite);
  const well = createMesh();
  lathe(well, [[0.48, 0.47], [0.47, 0.42], [0, 0.42]], { segments: 72 });
  add(well, { color: [0.62, 0.63, 0.65], shine: 70, spec: 0.6 });
  const ports = createMesh();
  [0.2, 0.32].forEach((y) => lathe(ports, [[0.04, 0], [0.04, 0.05], [0.025, 0.055], [0.025, 0.09]], { segments: 20, place: along([0.61, y, 0.1], [1, 0, 0]) }));
  add(ports, MATERIALS.steel);
  return describe(parts, { fill: 0.84 });
}

function breeze() {
  const { parts, add } = collector();
  const base = createMesh();
  lathe(base, [[0, 0], [0.5, 0], [0.52, 0.015], [0.5, 0.035], [0.22, 0.04], [0, 0.04]], { segments: 72 });
  add(base, MATERIALS.aluminium);
  const hub = createMesh();
  lathe(hub, [[0.2, 0.04], [0.2, 0.17], [0.19, 0.18], [0, 0.18]], { segments: 48 });
  add(hub, MATERIALS.steel);
  const rods = createMesh();
  [-0.12, 0.12].forEach((x) => {
    rod(rods, [x, 0.04, -0.32], [x, 1.3, -0.32], 0.014, 12);
    disc(rods, x, -0.32, 0.03, 0.04, 0.08, 16);
  });
  lathe(rods, [[0.025, 0], [0.025, 0.07]], { segments: 16, place: along([0.2, 0.11, 0], [1, 0, 0]) });
  add(rods, MATERIALS.steel);
  return describe(parts, { fill: 0.86 });
}

const BUILDERS = { stirringHotplate, findenser, heatOn, coolIt, starfish, greenhousePlus: () => greenhouse(false), greenhouseBlowdown: () => greenhouse(true), greenhouseWorkUp, tornado, carousel6, carouselWorkUp, storm, breeze };

export default function build(variant = "stirringHotplate") {
  return (BUILDERS[variant] ?? stirringHotplate)();
}

