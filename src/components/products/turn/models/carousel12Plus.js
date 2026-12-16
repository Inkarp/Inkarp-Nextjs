// Radleys Carousel 12 Plus on its stirring hotplate, drawn from the product
// photo (proportions and colours) and the page's specs (12 positions). The
// back, the centre of the head and the display are left plain. The cooled
// variant sits it in the blue Cool-It bowl of ice, as in its photo.
// Units: the hotplate is 1.12 wide.

import { block, box, collector, createMesh, describe, lathe, MATERIALS, moveTo, slopedBody, TAU } from "./kit";

const POSITIONS = 12;
const RING = 0.3; // radius of the ring of tubes and caps
const FRONT = Math.PI / 2; // angle of +z, where the first position sits

const LOCAL = {
  plate: { color: [0.11, 0.11, 0.12], shine: 60, spec: 0.5 },
  ptfe: { color: [0.94, 0.94, 0.95], shine: 18, spec: 0.12 },
  slot: { color: [0.1, 0.1, 0.11], shine: 30, spec: 0.3 },
  seam: { color: [0.74, 0.74, 0.76], shine: 18, spec: 0.1 },
  head: { color: [0.29, 0.29, 0.31], shine: 22, spec: 0.22 },
  cap: { color: [0.91, 0.91, 0.92], shine: 28, spec: 0.2 },
  feet: { color: [0.16, 0.16, 0.17], shine: 20, spec: 0.15 },
  knob: { color: [0.09, 0.09, 0.1], shine: 40, spec: 0.35 },
};

const FOOT = 0.035;
const BODY = slopedBody({ halfX: 0.56, back: -0.5, front: 0.66, radius: 0.12, top: 0.2, crease: 0.18, frontTop: 0.105 });

function hotplate(add) {
  const feet = createMesh();
  block(feet, BODY.outline(0.03), 0, () => FOOT);
  add(feet, LOCAL.feet);

  const body = createMesh();
  block(body, BODY.outline(), FOOT, BODY.topAt, BODY.split);
  add(body, MATERIALS.orange);

  // The display window on the panel, left blank: no reading is made up.
  const display = createMesh();
  BODY.patch(display, [-0.22, 0.16], [0.4, 0.53]);
  add(display, MATERIALS.glossBlack);

  const buttons = createMesh();
  [-0.1, 0.03].forEach((x) => lathe(buttons, [[0.027, 0], [0.027, 0.011], [0.023, 0.015], [0, 0.015]], { segments: 24, place: BODY.onPanel(x, 0.6) }));
  add(buttons, MATERIALS.green);

  const knob = createMesh();
  lathe(knob, [[0.088, 0], [0.088, 0.058], [0.088, 0.058], [0.08, 0.072], [0.068, 0.076], [0, 0.076]], { segments: 40, place: BODY.onPanel(0.36, 0.45) });
  add(knob, LOCAL.knob);
}

function carousel(add) {
  const angleOf = (position) => FRONT + (position / POSITIONS) * TAU;

  const plate = createMesh();
  lathe(plate, [[0.405, 0.2], [0.405, 0.224], [0.405, 0.224], [0.396, 0.226], [0, 0.226]], { segments: 64 });
  add(plate, LOCAL.plate);

  // The white base ring, with a viewing slot at each position and a seam between.
  const ring = createMesh();
  lathe(ring, [[0.385, 0.226], [0.385, 0.446], [0.385, 0.446], [0.38, 0.458], [0.37, 0.462], [0.37, 0.462], [0.16, 0.462]], { segments: 72 });
  add(ring, LOCAL.ptfe);

  const slots = createMesh();
  const seams = createMesh();
  for (let position = 0; position < POSITIONS; position += 1) {
    const angle = angleOf(position);
    lathe(slots, [[0.3866, 0.258], [0.3866, 0.424]], { segments: 4, from: angle - 0.055, to: angle + 0.055 });
    const between = angle + Math.PI / POSITIONS;
    lathe(seams, [[0.3862, 0.226], [0.3862, 0.452]], { segments: 1, from: between - 0.007, to: between + 0.007 });
  }
  add(slots, LOCAL.slot);
  add(seams, LOCAL.seam);

  // The reflux head, with the orange band round it (left without lettering).
  const head = createMesh();
  lathe(
    head,
    [[0.17, 0.59], [0.414, 0.59], [0.414, 0.59], [0.43, 0.606], [0.43, 0.606], [0.43, 0.824], [0.426, 0.835], [0.414, 0.84], [0.414, 0.84], [0, 0.84]],
    { segments: 72 }
  );
  add(head, LOCAL.head);

  const band = createMesh();
  lathe(band, [[0.43, 0.64], [0.4335, 0.64], [0.4335, 0.64], [0.4335, 0.696], [0.4335, 0.696], [0.43, 0.696]], { segments: 72 });
  add(band, MATERIALS.orange);

  const caps = createMesh();
  for (let position = 0; position < POSITIONS; position += 1) {
    const angle = angleOf(position);
    lathe(
      caps,
      [[0.068, 0.84], [0.068, 0.946], [0.064, 0.96], [0.055, 0.967], [0.055, 0.967], [0.03, 0.967], [0.03, 0.967], [0.03, 0.996], [0.026, 1.004], [0, 1.006]],
      { segments: 32, place: moveTo(RING * Math.cos(angle), 0, RING * Math.sin(angle)) }
    );
  }
  add(caps, LOCAL.cap);

  // One glass tube per position, each its own part so they can be drawn back to front.
  for (let position = 0; position < POSITIONS; position += 1) {
    const angle = angleOf(position);
    const tube = createMesh();
    lathe(tube, [[0.046, 0.42], [0.046, 0.596]], { segments: 28, place: moveTo(RING * Math.cos(angle), 0, RING * Math.sin(angle)) });
    add(tube, MATERIALS.glass);
  }
}

// The blue bowl round the station, filled with ice up to the tubes, with its pouring lip at the back left.
function coolBowl(add) {
  const bowl = createMesh();
  lathe(
    bowl,
    [[0.4, 0.226], [0.5, 0.236], [0.58, 0.28], [0.64, 0.4], [0.68, 0.53], [0.7, 0.56], [0.7, 0.56], [0.67, 0.565], [0.63, 0.47], [0.57, 0.33], [0.5, 0.28], [0.405, 0.27]],
    { segments: 72 }
  );
  box(bowl, [-0.7, -0.52], [0.54, 0.565], [-0.62, -0.44], 0.06);
  add(bowl, { color: [0.13, 0.5, 0.86], shine: 50, spec: 0.35 });
  const ice = createMesh();
  lathe(ice, [[0.64, 0.47], [0.385, 0.47]], { segments: 72 });
  add(ice, { color: [0.82, 0.88, 0.93], shine: 70, spec: 0.5 });
}

export default function build(variant) {
  const { parts, add } = collector();
  hotplate(add);
  carousel(add);
  if (variant === "cooled") {
    coolBowl(add);
    return describe(parts, { fill: 0.86 });
  }
  return {
    parts,
    // The sphere the camera frames, and (for a phone's portrait frame) a tighter one.
    bounds: { centre: [0, 0.5, 0.06], radius: 0.8 },
    // How far the model reaches from the turn axis, in plan (sets the ring).
    footprint: 0.83,
    // The soft floor shadow: a rounded box in plan.
    shadow: { centre: [0, 0.08], half: [0.56, 0.58], radius: 0.12 },
  };
}
