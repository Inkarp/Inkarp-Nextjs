// Heidolph Hei-VAP rotary evaporators, drawn from the product photos: a
// dark control housing (display left blank, two knobs) under an aluminium
// column, the drive set at an angle with its clamp nuts, a vertical coil
// condenser with the receiving flask under it, the pear-shaped evaporating
// flask dipping into a steel heating bath, all on a dark base plate. The back
// is left plain; no lettering, logos or readings.
// Units: 1 is about 400 mm; built round the column, then centred.
// Variants differ in the display: Core landscape, Expert and Ultimate (and
// their Control versions) an upright touch display, larger on the Ultimate.

import { along, box, collector, createMesh, describe, frontPatch, lathe, MATERIALS, roundFlask, torus } from "./kit";

const VARIANTS = {
  core: { display: [[-0.15, 0.08], [0.41, 0.53]] },
  expert: { display: [[-0.12, 0.05], [0.33, 0.56]] },
  ultimate: { display: [[-0.145, 0.075], [0.31, 0.575]] },
};
const TILT = (25 * Math.PI) / 180;
const AXIS = [Math.cos(TILT), -Math.sin(TILT), 0];
const DRIVE = [-0.02, 1.04, 0.16];
const at = (s) => DRIVE.map((v, i) => v + AXIS[i] * s);
const CONDENSER = { x: -0.32, z: 0.16, radius: 0.095 };
const BATH = { x: 0.48, z: 0.12, radius: 0.28 };

const LOCAL = {
  housing: { color: [0.26, 0.27, 0.29], shine: 26, spec: 0.22 },
  drive: { color: [0.88, 0.88, 0.87], shine: 40, spec: 0.3 },
  bathInside: { color: [0.62, 0.63, 0.65], shine: 70, spec: 0.6 },
};

export default function build(variant = "core") {
  const options = VARIANTS[variant] ?? VARIANTS.core;
  const { parts, add } = collector();

  // Base plate, control housing and column.
  const plinth = createMesh();
  box(plinth, [-0.24, 0.78], [0, 0.08], [-0.32, 0.4], 0.05);
  add(plinth, MATERIALS.graphite);

  const housing = createMesh();
  box(housing, [-0.2, 0.19], [0.08, 0.6], [-0.3, 0.1], 0.03);
  add(housing, LOCAL.housing);

  const display = createMesh();
  frontPatch(display, ...options.display, 0.1015);
  add(display, MATERIALS.glossBlack);

  const knobRings = createMesh();
  const knobCopper = createMesh();
  const knobCentres = createMesh();
  [
    [-0.11, knobRings],
    [0.06, knobCopper],
  ].forEach(([x, ring]) => {
    lathe(ring, [[0.05, 0], [0.05, 0.026], [0.05, 0.026], [0.044, 0.03], [0.044, 0.03]], { segments: 36, place: along([x, 0.26, 0.1], [0, 0, 1]) });
    lathe(knobCentres, [[0.044, 0], [0.044, 0.032], [0.04, 0.035], [0, 0.036]], { segments: 36, place: along([x, 0.26, 0.1], [0, 0, 1]) });
  });
  lathe(knobCentres, [[0.02, 0], [0.02, 0.012], [0, 0.013]], { segments: 20, place: along([0.13, 0.13, 0.1], [0, 0, 1]) });
  add(knobRings, MATERIALS.steel);
  add(knobCopper, MATERIALS.copper);
  add(knobCentres, MATERIALS.black);

  const column = createMesh();
  box(column, [-0.18, 0.17], [0.6, 1.26], [-0.26, 0.06], 0.02);
  box(column, [-0.1, 0.06], [0.98, 1.1], [0.04, 0.12], 0.01);
  add(column, MATERIALS.aluminium);

  const fittings = createMesh();
  box(fittings, [0.02, 0.1], [1.26, 1.29], [-0.12, -0.02], 0.008);
  lathe(fittings, [[0.025, 0], [0.025, 0.04], [0.02, 0.045], [0, 0.046]], { segments: 24, place: along([0.17, 1.05, -0.08], [1, 0, 0]) });
  add(fittings, MATERIALS.black);

  // The drive at its angle, with a clamp nut at each end.
  const drive = createMesh();
  lathe(drive, [[0, 0], [0.07, 0], [0.085, 0.016], [0.085, 0.31], [0.07, 0.326], [0, 0.326]], { segments: 40, place: along(at(-0.163), AXIS) });
  add(drive, LOCAL.drive);
  const nuts = createMesh();
  lathe(nuts, [[0.04, 0], [0.068, 0], [0.068, 0.062], [0.04, 0.062]], { segments: 36, place: along(at(-0.225), AXIS) });
  lathe(nuts, [[0.05, 0], [0.078, 0], [0.078, 0.062], [0.07, 0.072], [0.04, 0.072]], { segments: 36, place: along(at(0.163), AXIS) });
  add(nuts, MATERIALS.black);

  // The heating bath: dark base band, steel walls, a rolled rim, steel inside.
  const bath = createMesh();
  lathe(
    bath,
    [[0, 0.08], [0.262, 0.08], [0.272, 0.09], [0.272, 0.34], [0.272, 0.34], [0.28, 0.345], [0.28, 0.735], [0.285, 0.742], [0.282, 0.75], [0.268, 0.75], [0.268, 0.75], [0.268, 0.5], [0.268, 0.5], [0, 0.5]],
    { segments: 72, place: (p, n) => [[p[0] + BATH.x, p[1], p[2] + BATH.z], n] }
  );
  add(bath, LOCAL.bathInside);
  const bathBand = createMesh();
  lathe(bathBand, [[0.274, 0.085], [0.274, 0.338]], { segments: 72, place: (p, n) => [[p[0] + BATH.x, p[1], p[2] + BATH.z], n] });
  add(bathBand, MATERIALS.graphite);
  const bathWall = createMesh();
  lathe(bathWall, [[0.2815, 0.35], [0.2815, 0.73]], { segments: 72, place: (p, n) => [[p[0] + BATH.x, p[1], p[2] + BATH.z], n] });
  add(bathWall, MATERIALS.aluminium);
  const handle = createMesh();
  box(handle, [0.23, 0.31], [0.5, 0.64], [0.28, 0.37], 0.015);
  add(handle, MATERIALS.graphite);

  // Condenser fittings: stopper, side tap, the joint clamp over the receiving flask.
  const stopper = createMesh();
  lathe(stopper, [[0.024, 1.84], [0.024, 1.88], [0.02, 1.886], [0, 1.888]], { segments: 24, place: (p, n) => [[p[0] + CONDENSER.x, p[1], p[2] + CONDENSER.z], n] });
  add(stopper, MATERIALS.aluminium);
  const tap = createMesh();
  lathe(tap, [[0.022, 0], [0.022, 0.04], [0.018, 0.046], [0, 0.047]], { segments: 20, place: along([CONDENSER.x - CONDENSER.radius + 0.005, 1.3, CONDENSER.z], [-1, 0, 0]) });
  add(tap, MATERIALS.black);
  const clamp = createMesh();
  torus(clamp, 0.04, 0.008, { segments: 32, sides: 8, place: (p, n) => [[p[0] + CONDENSER.x, p[1] + 0.97, p[2] + CONDENSER.z], n] });
  box(clamp, [CONDENSER.x - 0.15, CONDENSER.x - 0.035], [0.958, 0.982], [CONDENSER.z - 0.018, CONDENSER.z + 0.018], 0.006);
  add(clamp, MATERIALS.steel);

  // Glass, each piece its own part so the glass can be drawn back to front.
  const condenser = createMesh();
  lathe(
    condenser,
    [[0.03, 0.95], [0.03, 1.02], [0.05, 1.06], [CONDENSER.radius, 1.12], [CONDENSER.radius, 1.74], [0.08, 1.78], [0.03, 1.8], [0.03, 1.84]],
    { segments: 48, place: (p, n) => [[p[0] + CONDENSER.x, p[1], p[2] + CONDENSER.z], n] }
  );
  add(condenser, MATERIALS.glass);
  const coil = createMesh();
  for (let turn = 0; turn < 15; turn += 1) torus(coil, 0.062, 0.008, { segments: 32, sides: 6, place: (p, n) => [[p[0] + CONDENSER.x, p[1] + 1.18 + turn * 0.036, p[2] + CONDENSER.z], n] });
  lathe(coil, [[0.014, 1.12], [0.014, 1.74]], { segments: 16, place: (p, n) => [[p[0] + CONDENSER.x, p[1], p[2] + CONDENSER.z], n] });
  add(coil, MATERIALS.coil);
  const receiver = createMesh();
  lathe(receiver, roundFlask(0.79, 0.135, 0.03, 0.96), { segments: 48, place: (p, n) => [[p[0] + CONDENSER.x, p[1], p[2] + CONDENSER.z], n] });
  add(receiver, MATERIALS.glass);
  const duct = createMesh();
  lathe(duct, [[0.028, 0], [0.028, 0.105]], { segments: 24, place: along(at(-0.33), AXIS) });
  add(duct, MATERIALS.glass);
  const flask = createMesh();
  lathe(
    flask,
    [[0.033, 0.235], [0.033, 0.42], [0.05, 0.45], [0.085, 0.49], [0.112, 0.53], [0.125, 0.57], [0.124, 0.61], [0.11, 0.645], [0.08, 0.675], [0.04, 0.692], [0, 0.698]],
    { segments: 48, place: along(DRIVE, AXIS) }
  );
  add(flask, MATERIALS.glass);

  return describe(parts, { fill: 0.86 });
}
