// BWB Technologies flame photometers, drawn from the product photos: the
// shared housing with its sloping keypad and display front, the hexagonal
// chimney with its mesh cap, nebuliser and drip tray; and the Flash model.
// Trims follow each photo (nebuliser colour, sample box on top). No
// lettering, logos or readings.

import { painter, range, wedge } from "./archetypes";
import { box, collector, describe, disc, lathe, MATERIALS, moveTo } from "./kit";

const BLUE = "#2346a8";
const DARK = "#3e4247";
const MESH = "#b9bec2";
const TRAY = { ...MATERIALS.glass, color: [0.95, 0.96, 0.97], alpha: 0.75 };

function hexPrism(put, colour, x, z, r, y0, y1) {
  put(colour, (m) => lathe(m, [[0, y0], [r, y0], [r, y0], [r, y1], [r, y1], [0, y1]], { segments: 6, place: moveTo(x, 0, z) }));
}

function chimney(put, x, z, top = 0.5) {
  hexPrism(put, DARK, x, z, 0.07, 0.06, top);
  hexPrism(put, MESH, x, z, 0.095, top, top + 0.08);
  put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => lathe(m, [[0.08, top + 0.08], [0.08, top + 0.081]], { segments: 6, place: moveTo(x, 0, z) }));
}

function nebuliser(put, x, z, colour) {
  put("glass", (m) => lathe(m, [[0.012, 0.1], [0.018, 0.14], [0.018, 0.2], [0.03, 0.22]], { segments: 16, place: moveTo(x, 0, z) }));
  put(colour, (m) => disc(m, x, z, 0.02, 0.2, 0.23, 16));
  put("#e9ebec", (m) => disc(m, x, z, 0.008, 0.06, 0.1, 10));
}

function photometer(put, { neb = BLUE, sampleBox = false }) {
  put(BLUE, (m) => box(m, [-0.18, 0.2], [0, 0.07], [-0.18, 0.18], 0.02));
  const body = wedge(put, { x: -0.06, z: 0, w: 0.26, d: 0.34, back: 0.42, front: 0.13, crease: 0.15, colour: DARK, radius: 0.02, screen: 0.02, screenColour: BLUE });
  put("#b7c9a0", (m) => body.patch(m, [-0.16, 0.02], [-0.1, -0.02], 0.004));
  const keys = [];
  range(-0.15, -0.1, 2).forEach((x) => range(0.0, 0.12, 4).forEach((z) => keys.push([x, z, "#e9ebec"])));
  range(-0.05, 0.02, 2).forEach((x) => range(0.02, 0.12, 3).forEach((z, j) => keys.push([x, z, ["#2f9d55", "#3a6fd0", "#d23a3a"][j] ?? "#e9ebec"])));
  keys.forEach(([x, z, c]) => put(c, (m) => lathe(m, [[0.012, 0], [0.012, 0.005], [0, 0.006]], { segments: 12, place: body.onPanel(x, z, 0.003) })));
  put(BLUE, (m) => box(m, [-0.2, -0.18], [0.07, 0.36], [-0.17, 0.1], 0.008));
  chimney(put, 0.12, -0.05);
  nebuliser(put, 0.12, 0.06, neb);
  put(TRAY, (m) => box(m, [0.0, 0.3], [0.0, 0.025], [0.04, 0.3], 0.02));
  if (sampleBox) {
    put("#eef0f1", (m) => box(m, [-0.12, 0.0], [0.42, 0.47], [-0.17, -0.07], 0.008));
    put(BLUE, (m) => box(m, [-0.13, 0.01], [0.4, 0.42], [-0.18, -0.06], 0.008));
  }
}

function flash(put) {
  put(BLUE, (m) => box(m, [-0.24, 0.12], [0, 0.2], [-0.16, 0.16], 0.03));
  put(DARK, (m) => lathe(m, [[0, 0], [0.16, 0], [0.16, 0.02], [0.12, 0.1], [0.04, 0.14], [0, 0.145]], { segments: 30, from: 0, to: Math.PI, place: (p, n) => [[p[0] * 1.1 - 0.06, 0.2 + p[2] * 0.9, p[1] - 0.16], [n[0], n[2], n[1]]] }));
  put("#e8c15a", (m) => box(m, [-0.18, -0.06], [0.06, 0.14], [0.16, 0.165], 0.006));
  put(DARK, (m) => box(m, [0.06, 0.2], [0.06, 0.58], [-0.12, 0.02], 0.015));
  put(MESH, (m) => box(m, [0.04, 0.22], [0.58, 0.66], [-0.14, 0.04], 0.01));
  nebuliser(put, 0.13, 0.08, BLUE);
  put(TRAY, (m) => box(m, [0.0, 0.3], [0.0, 0.025], [0.04, 0.3], 0.02));
}

const BUILDERS = {
  bioAv: (put) => photometer(put, { sampleBox: true }),
  bio: (put) => photometer(put, { sampleBox: true }),
  flash,
  li: (put) => photometer(put, {}),
  nuclear: (put) => photometer(put, {}),
  soil: (put) => photometer(put, { neb: "#5fc94a", sampleBox: true }),
  sugar: (put) => photometer(put, { neb: "#5fc94a" }),
  synfuels: (put) => photometer(put, { neb: "#f2d230" }),
  xp: (put) => photometer(put, {}),
  xpPlus: (put) => photometer(put, {}),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.xp)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
