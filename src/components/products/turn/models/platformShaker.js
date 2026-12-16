// Heidolph platform shakers, drawn from the product photos. Three bodies:
// "max" (Titramax, Rotamax, Unimax, Promax, Vibramax): a white housing with
// a dark sloping front panel (knobs and switches, or a display left blank
// with keys and a knob), a black platform on top with a raised rim, divided
// into plate places on the Titramax or with a non-slip grid; "hei"
// (Hei-SHAKE Orbital): a low white housing on a dark base with an angled
// display and knob, a flat black platform with corner screws; "tilt"
// (Hei-SHAKE Wave and Rock, Duomax): the platform tilted on a round black
// pedestal. The Titramax package adds the clear incubator hood. The backs
// are left plain; no lettering or scales. Units: 1 is about 250 mm.

import { along, block, box, collector, createMesh, describe, disc, frontPatch, lathe, MATERIALS, placed, pose, slopedBody } from "./kit";

const P_SMALL = [0.88, 0.88];
const P_LARGE = [1.16, 1.03];
const P_HEI = [0.98, 0.86];
const P_HEI_2000 = [1.3, 1.02];

const VARIANTS = {
  titramax101: { style: "max", platform: P_SMALL, top: "plates", plates: [2, 2], controls: "knobs" },
  titramax100: { style: "max", platform: P_SMALL, top: "plates", plates: [2, 2], controls: "knobs" },
  titramax1000: { style: "max", platform: P_LARGE, top: "plates", plates: [3, 2], controls: "knobs" },
  titramaxPackage: { style: "max", platform: P_LARGE, top: "plates", plates: [3, 2], controls: "knobs", hood: true },
  rotamax120: { style: "max", platform: P_SMALL, top: "grid", controls: "knobs" },
  vibramax100: { style: "max", platform: P_SMALL, top: "grid", controls: "knobs", tall: true },
  unimax1010: { style: "max", platform: P_LARGE, top: "grid", controls: "display" },
  promax1020: { style: "max", platform: P_LARGE, top: "grid", controls: "display" },
  orbitalExpert: { style: "hei", platform: P_HEI, top: "flat" },
  orbitalExpert2000: { style: "hei", platform: P_HEI_2000, top: "flat" },
  orbitalCore: { style: "hei", platform: P_HEI, top: "grid" },
  orbitalCore2000: { style: "hei", platform: P_HEI_2000, top: "grid" },
  waveCore: { style: "tilt", platform: P_HEI, top: "grid", tilt: [0.07, 0.07] },
  waveCore2000: { style: "tilt", platform: P_HEI_2000, top: "grid", tilt: [0.07, 0.07] },
  rockCore: { style: "tilt", platform: P_HEI, top: "grid", tilt: [0.09, 0] },
  rockCore2000: { style: "tilt", platform: P_HEI_2000, top: "grid", tilt: [0.09, 0] },
  duomax1030: { style: "tilt", platform: P_LARGE, top: "grid", tilt: [0.09, 0], base: "max" },
};

const MAT = { color: [0.15, 0.15, 0.16], shine: 30, spec: 0.25 };
const GRID = { color: [0.24, 0.24, 0.25], shine: 30, spec: 0.25 };

// The black platform at height y: plate with a rim, then plate places or a grid.
function platform(add, [width, depth], y, top, plates, place) {
  const run = (mesh, fn) => (place ? placed(mesh, place, fn) : fn(mesh));
  const hx = width / 2;
  const hz = depth / 2;
  const plate = createMesh();
  run(plate, (mesh) => {
    box(mesh, [-hx, hx], [y, y + 0.035], [-hz, hz], 0.03);
    box(mesh, [-hx, hx], [y + 0.035, y + 0.06], [-hz, -hz + 0.025], 0.01);
    box(mesh, [-hx, hx], [y + 0.035, y + 0.06], [hz - 0.025, hz], 0.01);
    box(mesh, [-hx, -hx + 0.025], [y + 0.035, y + 0.06], [-hz, hz], 0.01);
    box(mesh, [hx - 0.025, hx], [y + 0.035, y + 0.06], [-hz, hz], 0.01);
  });
  add(plate, MAT);
  const marks = createMesh();
  run(marks, (mesh) => {
    if (top === "plates") {
      const [cols, rows] = plates;
      for (let c = 1; c < cols; c += 1) {
        const x = -hx + (width * c) / cols;
        box(mesh, [x - 0.012, x + 0.012], [y + 0.035, y + 0.055], [-hz, hz], 0.004);
      }
      for (let r = 1; r < rows; r += 1) {
        const z = -hz + (depth * r) / rows;
        box(mesh, [-hx, hx], [y + 0.035, y + 0.055], [z - 0.012, z + 0.012], 0.004);
      }
    } else if (top === "grid") {
      for (let x = -hx + 0.07; x < hx - 0.05; x += 0.07) box(mesh, [x - 0.004, x + 0.004], [y + 0.035, y + 0.04], [-hz + 0.03, hz - 0.03], 0.002);
      for (let z = -hz + 0.07; z < hz - 0.05; z += 0.07) box(mesh, [-hx + 0.03, hx - 0.03], [y + 0.035, y + 0.04], [z - 0.004, z + 0.004], 0.002);
    } else {
      [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => disc(mesh, sx * (hx - 0.05), sz * (hz - 0.05), 0.018, y + 0.035, y + 0.045, 16)));
    }
  });
  if (marks.positions.length) add(marks, top === "flat" ? MATERIALS.steel : GRID);
}

function maxBody(add, [width, depth], { tall, controls }) {
  const top = tall ? 0.36 : 0.3;
  const body = slopedBody({ halfX: width / 2 - 0.03, back: -depth / 2 + 0.03, front: depth / 2 + 0.02, radius: 0.08, top, crease: depth / 2 - 0.2, frontTop: 0.16 });
  const feet = createMesh();
  block(feet, body.outline(0.04), 0, () => 0.03);
  add(feet, tall ? MATERIALS.black : MATERIALS.rubber);
  const housing = createMesh();
  block(housing, body.outline(), 0.03, body.topAt, body.split);
  add(housing, MATERIALS.white);
  const panel = createMesh();
  body.patch(panel, [-width / 2 + 0.12, width / 2 - 0.12], [depth / 2 - 0.17, depth / 2 - 0.01]);
  add(panel, MATERIALS.graphite);
  const knobs = createMesh();
  const switches = createMesh();
  const z = depth / 2 - 0.09;
  if (controls === "knobs") {
    [-0.14, 0.02].forEach((x) => lathe(knobs, [[0.05, 0], [0.05, 0.04], [0.045, 0.048], [0, 0.05]], { segments: 32, place: body.onPanel(x, z) }));
    [0.16, 0.24].forEach((x) => placed(switches, body.onPanel(x, z), (mesh) => box(mesh, [-0.025, 0.025], [0, 0.02], [-0.04, 0.04], 0.006)));
  } else {
    const display = createMesh();
    body.patch(display, [-0.24, -0.06], [z - 0.045, z + 0.045], 0.006);
    add(display, MATERIALS.glossBlack);
    [-0.01, 0.05, 0.11].forEach((x) => placed(switches, body.onPanel(x, z), (mesh) => box(mesh, [-0.02, 0.02], [0, 0.008], [-0.02, 0.02], 0.006)));
    lathe(knobs, [[0.04, 0], [0.04, 0.035], [0, 0.04]], { segments: 28, place: body.onPanel(0.25, z) });
  }
  add(knobs, MATERIALS.steel);
  add(switches, MATERIALS.black);
  const carrier = createMesh();
  box(carrier, [-width / 2 + 0.06, width / 2 - 0.06], [top, top + 0.03], [-depth / 2 + 0.06, depth / 2 - 0.22], 0.03);
  add(carrier, MATERIALS.aluminium);
  return top + 0.03;
}

function heiBody(add, [width, depth]) {
  const base = createMesh();
  box(base, [-width / 2 + 0.04, width / 2 - 0.04], [0, 0.06], [-depth / 2 + 0.04, depth / 2 - 0.02], 0.06);
  add(base, MATERIALS.graphite);
  const housing = createMesh();
  box(housing, [-width / 2 + 0.05, width / 2 - 0.05], [0.06, 0.22], [-depth / 2 + 0.05, depth / 2 - 0.04], 0.06);
  add(housing, MATERIALS.white);
  // The angled display panel at the front right.
  const panel = createMesh();
  placed(panel, pose({ x: width / 2 - 0.3, y: 0.08, z: depth / 2 - 0.04, tiltX: -0.35 }), (mesh) => box(mesh, [-0.17, 0.17], [0, 0.13], [-0.03, 0.0], 0.01));
  add(panel, MATERIALS.graphite);
  const display = createMesh();
  placed(display, pose({ x: width / 2 - 0.34, y: 0.08, z: depth / 2 - 0.04, tiltX: -0.35 }), (mesh) => frontPatch(mesh, [-0.1, 0.06], [0.025, 0.11], 0.002));
  add(display, MATERIALS.glossBlack);
  const knob = createMesh();
  lathe(knob, [[0.035, 0], [0.035, 0.03], [0, 0.034]], { segments: 28, place: along([width / 2 - 0.2, 0.14, depth / 2 - 0.05], [0, Math.sin(0.35), Math.cos(0.35)]) });
  add(knob, MATERIALS.steel);
  const pillar = createMesh();
  box(pillar, [-0.2, 0.2], [0.22, 0.26], [-0.2, 0.15], 0.03);
  add(pillar, MATERIALS.aluminium);
  return 0.26;
}

function tiltBody(add, size, options) {
  const top = options.base === "max" ? maxBody(add, size, { controls: "knobs" }) - 0.03 : heiBody(add, size) - 0.04;
  const pedestal = createMesh();
  lathe(pedestal, [[0.26, top], [0.27, top + 0.02], [0.27, top + 0.09], [0.24, top + 0.11], [0, top + 0.11]], { segments: 48 });
  add(pedestal, MATERIALS.black);
  return top + 0.1;
}

export default function build(variant = "titramax100") {
  const options = VARIANTS[variant] ?? VARIANTS.titramax100;
  const { parts, add } = collector();
  if (options.style === "tilt") {
    const y = tiltBody(add, options.platform, options);
    const [ax, az] = options.tilt;
    const tilt = (p, n) => {
      const lifted = [p[0], p[1] - y, p[2]];
      const turn = pose({ tiltX: ax, tiltZ: az });
      const [q, m] = turn(lifted, n);
      return [[q[0], q[1] + y + 0.03, q[2]], m];
    };
    platform(add, options.platform, y, options.top, options.plates, tilt);
  } else {
    const y = options.style === "hei" ? heiBody(add, options.platform) : maxBody(add, options.platform, options);
    platform(add, options.platform, y, options.top, options.plates);
    if (options.hood) {
      const [width, depth] = options.platform;
      const hood = createMesh();
      box(hood, [-width / 2 - 0.03, width / 2 + 0.03], [y, y + 0.42], [-depth / 2 - 0.03, depth / 2 + 0.03], 0.04);
      add(hood, { ...MATERIALS.glass, alpha: 0.1 });
    }
  }
  return describe(parts, { fill: 0.82 });
}
