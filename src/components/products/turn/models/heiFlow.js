// Heidolph Hei-FLOW peristaltic pumps, drawn from the product photos: a
// deep pale-grey housing, black grips down its front edges, a dark control
// panel at the top of the front (Ultimate: display left blank and keys;
// Expert: keys and a steel knob; Core: two switches and a steel knob) and
// the dark pump head cover below with its round port. The back is left
// plain; no lettering or logos. Units: 1 is about 250 mm.

import { along, box, collector, createMesh, describe, frontPatch, lathe, MATERIALS, torus } from "./kit";

const VARIANTS = {
  core: { knob: true, switches: true, display: false, keys: 0 },
  expert: { knob: true, switches: false, display: false, keys: 2 },
  ultimate: { knob: false, switches: false, display: true, keys: 6 },
};

const FRONT = 0.36;

export default function build(variant = "ultimate") {
  const options = VARIANTS[variant] ?? VARIANTS.ultimate;
  const { parts, add } = collector();

  const housing = createMesh();
  box(housing, [-0.33, 0.33], [0.02, 0.68], [-0.5, FRONT - 0.02], 0.05);
  add(housing, { color: [0.88, 0.88, 0.88], shine: 30, spec: 0.2 });
  const feet = createMesh();
  box(feet, [-0.3, 0.3], [0, 0.02], [-0.46, 0.3], 0.03);
  add(feet, MATERIALS.rubber);

  // Grips down both front edges.
  const grips = createMesh();
  box(grips, [-0.345, -0.3], [0.04, 0.56], [FRONT - 0.18, FRONT], 0.012);
  box(grips, [0.3, 0.345], [0.04, 0.56], [FRONT - 0.18, FRONT], 0.012);
  add(grips, MATERIALS.rubber);

  // The front: a white frame, the control panel on top, the pump head cover below.
  const frame = createMesh();
  box(frame, [-0.3, 0.3], [0.04, 0.64], [FRONT - 0.04, FRONT], 0.02);
  add(frame, MATERIALS.white);
  const panel = createMesh();
  frontPatch(panel, [-0.25, 0.25], [0.47, 0.6], FRONT + 0.001);
  add(panel, MATERIALS.graphite);
  const cover = createMesh();
  box(cover, [-0.25, 0.25], [0.07, 0.44], [FRONT - 0.01, FRONT + 0.02], 0.015);
  add(cover, MATERIALS.darkGrey);
  const port = createMesh();
  lathe(port, [[0.045, 0], [0.045, 0.02], [0.03, 0.022], [0.03, 0.01], [0, 0.01]], { segments: 32, place: along([0, 0.2, FRONT + 0.02], [0, 0, 1]) });
  add(port, MATERIALS.steel);

  const controls = createMesh();
  if (options.display) {
    const display = createMesh();
    frontPatch(display, [0.0, 0.12], [0.52, 0.58], FRONT + 0.003);
    add(display, MATERIALS.glossBlack);
  }
  for (let index = 0; index < options.keys; index += 1) {
    const x = options.display ? -0.2 + (index % 3) * 0.06 : -0.2 + index * 0.07;
    const y = options.display ? 0.56 - Math.floor(index / 3) * 0.05 : 0.535;
    torus(controls, 0.016, 0.004, { segments: 20, sides: 6, place: along([x, y, FRONT + 0.003], [0, 0, 1]) });
  }
  if (options.switches) {
    box(controls, [-0.2, -0.15], [0.49, 0.58], [FRONT, FRONT + 0.02], 0.006);
    box(controls, [-0.13, -0.08], [0.49, 0.58], [FRONT, FRONT + 0.02], 0.006);
  }
  if (controls.positions.length) add(controls, MATERIALS.black);
  if (options.knob) {
    const knob = createMesh();
    lathe(knob, [[0.055, 0], [0.055, 0.035], [0.05, 0.042], [0, 0.044]], { segments: 36, place: along([0.15, 0.535, FRONT], [0, 0, 1]) });
    add(knob, MATERIALS.steel);
  }
  return describe(parts, { fill: 0.84 });
}
