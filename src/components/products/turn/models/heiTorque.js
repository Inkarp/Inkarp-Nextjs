// Heidolph Hei-TORQUE overhead stirrers, drawn from the product photos: an
// upright drive housing standing on its chuck. Expert and Ultimate: a dark
// ribbed body with a white front panel (display left blank, steel knob, a
// slot below), an orange ring above the black chuck; the Ultimate adds a row
// of keys. Core: a white housing with a dark display window, steel knob,
// two keys and a switch. The backs are left plain; no lettering or logos.
// Units: 1 is about 250 mm.

import { along, box, collector, createMesh, describe, frontPatch, lathe, MATERIALS, torus } from "./kit";

const VARIANTS = {
  core: { body: "white", keys: [], display: [[-0.12, 0.12], [1.02, 1.28]] },
  expert: { body: "dark", keys: [], display: [[-0.13, 0.13], [1.0, 1.3]] },
  ultimate: { body: "dark", keys: [-0.09, 0, 0.09], display: [[-0.13, 0.13], [1.06, 1.31]] },
};

function chuck(add) {
  const jaw = createMesh();
  lathe(jaw, [[0, 0], [0.05, 0], [0.068, 0.02], [0.082, 0.2], [0.086, 0.22], [0.086, 0.24]], { segments: 36 });
  add(jaw, MATERIALS.rubber);
  const grooves = createMesh();
  for (let index = 0; index < 8; index += 1) {
    const angle = (index / 8) * Math.PI * 2;
    lathe(grooves, [[0.0835, 0.05], [0.0835, 0.19]], { segments: 1, from: angle - 0.06, to: angle + 0.06 });
  }
  add(grooves, MATERIALS.black);
  const ring = createMesh();
  lathe(ring, [[0.09, 0.24], [0.092, 0.25], [0.092, 0.272], [0.09, 0.28]], { segments: 36 });
  add(ring, MATERIALS.orange);
  const neck = createMesh();
  lathe(neck, [[0.088, 0.28], [0.1, 0.33], [0.13, 0.38], [0, 0.385]], { segments: 36 });
  add(neck, MATERIALS.graphite);
}

export default function build(variant = "expert") {
  const options = VARIANTS[variant] ?? VARIANTS.expert;
  const { parts, add } = collector();
  chuck(add);

  const dark = options.body === "dark";
  const body = createMesh();
  box(body, [-0.2, 0.2], [0.38, 1.42], [-0.34, 0.18], 0.035);
  add(body, dark ? MATERIALS.graphite : { color: [0.8, 0.81, 0.82], shine: 40, spec: 0.35 });

  // Cooling ribs down the sides.
  if (dark) {
    const ribs = createMesh();
    for (let index = 0; index < 6; index += 1) {
      const z = -0.3 + index * 0.075;
      box(ribs, [-0.215, -0.2], [0.46, 1.36], [z, z + 0.03], 0.004);
      box(ribs, [0.2, 0.215], [0.46, 1.36], [z, z + 0.03], 0.004);
    }
    add(ribs, MATERIALS.darkGrey);
  }

  // The white front panel with its display, knob, keys and the slot (or switch).
  const front = createMesh();
  box(front, [-0.19, 0.19], [0.4, 1.4], [0.16, 0.22], 0.03);
  add(front, MATERIALS.white);
  const display = createMesh();
  frontPatch(display, ...options.display, 0.2215);
  add(display, MATERIALS.glossBlack);
  const line = createMesh();
  frontPatch(line, [-0.17, 0.17], [1.345, 1.352], 0.2215);
  add(line, MATERIALS.orange);

  const knob = createMesh();
  lathe(knob, [[0.08, 0], [0.08, 0.012], [0.08, 0.012], [0.072, 0.016], [0.072, 0.05], [0.068, 0.056], [0, 0.058]], { segments: 40, place: along([0, 0.78, 0.22], [0, 0, 1]) });
  add(knob, MATERIALS.steel);

  const keys = createMesh();
  options.keys.forEach((x) => torus(keys, 0.03, 0.005, { segments: 24, sides: 6, place: along([x, 0.93, 0.223], [0, 0, 1]) }));
  if (dark) {
    // The slot under the knob.
    box(keys, [-0.13, 0.13], [0.5, 0.505], [0.22, 0.226], 0.002);
    box(keys, [-0.13, 0.13], [0.56, 0.565], [0.22, 0.226], 0.002);
  } else {
    [-0.11, 0.11].forEach((x) => torus(keys, 0.028, 0.005, { segments: 24, sides: 6, place: along([x, 0.68, 0.223], [0, 0, 1]) }));
  }
  add(keys, MATERIALS.black);
  if (!dark) {
    const switchKey = createMesh();
    box(switchKey, [-0.04, 0.04], [0.47, 0.57], [0.21, 0.24], 0.01);
    add(switchKey, MATERIALS.black);
  }
  return describe(parts, { fill: 0.86 });
}
