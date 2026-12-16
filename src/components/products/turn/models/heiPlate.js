// Heidolph magnetic stirrers, drawn from the product photos. Hei-PLATE
// (Mix 20 L and the Mix 'n' Heat Core, Core Plus, Ultimate, Expert): a white
// housing on a dark base, a dark sloping control panel with an orange line,
// steel knobs (with a light ring on the Plus, Ultimate and Expert), displays
// left blank, and the round black plate on the flat top, a rod holder at the
// back left. Hei-MIX S: a white box with a white top plate and a dark front
// panel with its switch and dial. The backs and undersides are left plain;
// no lettering, scales or symbols. Units: 1 is about 250 mm.

import { block, box, collector, createMesh, describe, frontPatch, lathe, MATERIALS, along, slopedBody, torus } from "./kit";

const LIGHT = { blue: { color: [0.3, 0.6, 1], shine: 60, spec: 0.5 }, orange: MATERIALS.orange };

const VARIANTS = {
  mix20: { knobs: [[0.17, 0.35]], displays: [], lamp: false },
  core: { knobs: [[-0.165, 0.43], [0.17, 0.35]], displays: [], lamp: true },
  corePlus: { knobs: [[-0.19, 0.42, "orange"], [0.19, 0.42, "blue"]], displays: [[[-0.1, 0.1], [0.23, 0.33]]], lamp: false },
  ultimate: { knobs: [[-0.2, 0.45, "orange"], [0.2, 0.45, "blue"]], displays: [[[-0.29, -0.02], [0.21, 0.33]], [[0.02, 0.29], [0.21, 0.33]]], keys: [-0.065, 0, 0.065], lamp: false },
};
VARIANTS.expert = VARIANTS.ultimate;

const BASE = 0.07;
const BODY = slopedBody({ halfX: 0.35, back: -0.58, front: 0.58, radius: 0.08, top: 0.42, crease: 0.12, frontTop: 0.16 });
const PLATE = { z: -0.23, radius: 0.29 };

const LOCAL = {
  panel: { color: [0.21, 0.22, 0.23], shine: 40, spec: 0.3 },
  plate: { color: [0.13, 0.13, 0.14], shine: 70, spec: 0.55 },
  collar: { color: [0.86, 0.86, 0.85], shine: 50, spec: 0.4 },
  base: { color: [0.24, 0.25, 0.27], shine: 20, spec: 0.15 },
};

// Hei-MIX S: a white box, its white top plate, the dark front panel with a rocker switch and a white dial.
function buildMixS() {
  const { parts, add } = collector();
  const feet = createMesh();
  box(feet, [-0.27, 0.27], [0, 0.035], [-0.27, 0.27], 0.04);
  add(feet, MATERIALS.rubber);
  const body = createMesh();
  box(body, [-0.31, 0.31], [0.035, 0.27], [-0.31, 0.31], 0.07);
  add(body, MATERIALS.white);
  const top = createMesh();
  lathe(top, [[0, 0.27], [0.255, 0.27], [0.262, 0.278], [0.262, 0.29], [0.255, 0.296], [0, 0.297]], { segments: 64 });
  add(top, { color: [0.95, 0.95, 0.94], shine: 30, spec: 0.2 });
  const panel = createMesh();
  frontPatch(panel, [-0.27, 0.27], [0.07, 0.22], 0.3115);
  add(panel, MATERIALS.darkGrey);
  const line = createMesh();
  frontPatch(line, [-0.27, 0.27], [0.222, 0.23], 0.3115);
  add(line, MATERIALS.orange);
  const switchKey = createMesh();
  box(switchKey, [-0.2, -0.15], [0.11, 0.18], [0.3, 0.33], 0.008);
  add(switchKey, MATERIALS.black);
  const dial = createMesh();
  lathe(dial, [[0.07, 0], [0.07, 0.025], [0.066, 0.03], [0, 0.031]], { segments: 40, place: along([0.15, 0.145, 0.311], [0, 0, 1]) });
  add(dial, MATERIALS.white);
  return describe(parts);
}

export default function build(variant = "core") {
  if (variant === "mixS") return buildMixS();
  const options = VARIANTS[variant] ?? VARIANTS.core;
  const { parts, add } = collector();

  const base = createMesh();
  block(base, BODY.outline(0.025), 0, () => BASE);
  add(base, LOCAL.base);

  const body = createMesh();
  block(body, BODY.outline(), BASE, BODY.topAt, BODY.split);
  add(body, MATERIALS.white);

  // The control panel: dark, inside a white border, an orange line across its top.
  const panel = createMesh();
  BODY.patch(panel, [-0.315, 0.315], [0.15, 0.545]);
  add(panel, LOCAL.panel);
  const line = createMesh();
  BODY.patch(line, [-0.315, 0.315], [0.19, 0.198], 0.005);
  add(line, MATERIALS.orange);

  // Knobs: a dark collar and a brushed steel cap, some with a light ring round them.
  const collars = createMesh();
  const caps = createMesh();
  options.knobs.forEach(([x, z, light]) => {
    lathe(collars, [[0.086, 0], [0.086, 0.018], [0.086, 0.018], [0.08, 0.02], [0, 0.02]], { segments: 40, place: BODY.onPanel(x, z) });
    lathe(caps, [[0.074, 0.02], [0.074, 0.07], [0.072, 0.076], [0.066, 0.079], [0, 0.08]], { segments: 40, place: BODY.onPanel(x, z) });
    if (light) {
      const ring = createMesh();
      torus(ring, 0.09, 0.006, { segments: 40, sides: 6, place: BODY.onPanel(x, z, 0.004) });
      add(ring, LIGHT[light]);
    }
  });
  add(collars, MATERIALS.black);
  add(caps, MATERIALS.steel);

  // Displays, left blank, and small keys between the knobs.
  const displays = createMesh();
  options.displays.forEach(([xs, zs]) => BODY.patch(displays, xs, zs, 0.006));
  if (options.displays.length) add(displays, MATERIALS.glossBlack);
  if (options.keys) {
    const keys = createMesh();
    options.keys.forEach((x) => torus(keys, 0.022, 0.004, { segments: 24, sides: 6, place: BODY.onPanel(x, 0.47, 0.004) }));
    add(keys, { color: [0.55, 0.56, 0.58], shine: 30, spec: 0.3 });
  }

  // The heating indicator (Core): an orange ring and a dot between the knobs; the power key top right.
  if (options.lamp) {
    const lamp = createMesh();
    torus(lamp, 0.03, 0.004, { segments: 32, sides: 6, place: BODY.onPanel(0.0, 0.44, 0.004) });
    lathe(lamp, [[0.008, 0], [0.008, 0.004], [0, 0.004]], { segments: 12, place: BODY.onPanel(-0.02, 0.34, 0.002) });
    add(lamp, MATERIALS.orange);
  }
  const power = createMesh();
  torus(power, 0.024, 0.0035, { segments: 32, sides: 6, place: BODY.onPanel(0.262, 0.215, 0.004) });
  add(power, MATERIALS.green);

  // The heating plate on a pale collar.
  const collar = createMesh();
  lathe(collar, [[PLATE.radius + 0.012, 0.42], [PLATE.radius + 0.012, 0.432], [PLATE.radius + 0.012, 0.432], [0, 0.432]], { segments: 72, place: (p, n) => [[p[0], p[1], p[2] + PLATE.z], n] });
  add(collar, LOCAL.collar);
  const plate = createMesh();
  lathe(
    plate,
    [[PLATE.radius - 0.01, 0.432], [PLATE.radius, 0.44], [PLATE.radius, 0.472], [PLATE.radius, 0.472], [PLATE.radius - 0.008, 0.48], [PLATE.radius - 0.008, 0.48], [0, 0.48]],
    { segments: 72, place: (p, n) => [[p[0], p[1], p[2] + PLATE.z], n] }
  );
  add(plate, LOCAL.plate);

  // The support rod holder on the left side, towards the back.
  const holder = createMesh();
  box(holder, [-0.38, -0.35], [0.15, 0.27], [-0.5, -0.41], 0.01);
  add(holder, MATERIALS.black);

  return describe(parts, { fill: 0.84 });
}
