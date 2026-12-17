// PRO Scientific homogenizers, drawn from the product photos: the Bio-Gen
// PRO200 and PRO250 hand-held units (stood upright, without the hand), the
// PRO25D on its rod stand, the PRO400 benchtop range on the black column
// stand, and the Multi-Prep with its clear bowl of six probes. Sample jars
// in the photos are left out. No lettering, logos or readings.

import { painter, range } from "./archetypes";
import { along, box, collector, curve, describe, disc, frontPatch, lathe, MATERIALS, placed, pose, TAU, tube } from "./kit";

const TEAL = "#1d8a8c";
const WHITE = "#f1f2f2";
const GREY = "#d7d9d8";
const BLACK = "#1f2123";
const STEEL = "steel";

function keys(put, list, z) {
  list.forEach(([x, y, r = 0.008, c = "#e9ecec"]) => put(c, (m) => lathe(m, [[r, 0], [r, 0.004], [0, 0.005]], { segments: 14, place: along([x, y, z], [0, 0, 1]) })));
}

/** The generator probe hanging from a motor: collar, shaft and the wider tip. */
function shaft(put, x, z, top, bottom, r = 0.009) {
  put(BLACK, (m) => disc(m, x, z, r * 2.2, top - 0.025, top, 24));
  put(STEEL, (m) => lathe(m, [[0, bottom], [r * 1.4, bottom], [r * 1.4, bottom + 0.035], [r, bottom + 0.045], [r, top - 0.025]], { segments: 20, place: (p, n) => [[p[0] + x, p[1], p[2] + z], n] }));
}

function bioGen(put) {
  put(STEEL, (m) => lathe(m, [[0, 0], [0.006, 0], [0.006, 0.014], [0.0042, 0.02], [0.0042, 0.13]], { segments: 18 }));
  put(BLACK, (m) => lathe(m, [[0.006, 0.12], [0.013, 0.125], [0.017, 0.15], [0.019, 0.17]], { segments: 28 }));
  put(WHITE, (m) => lathe(m, [[0.019, 0.17], [0.022, 0.2], [0.022, 0.2]], { segments: 28 }));
  put(BLACK, (m) => lathe(m, [[0.022, 0.2], [0.024, 0.23], [0.024, 0.26]], { segments: 28 }));
  put(WHITE, (m) => lathe(m, [[0.024, 0.26], [0.025, 0.31], [0.022, 0.335]], { segments: 28 }));
  put("#4b4f54", (m) => lathe(m, [[0.022, 0.335], [0.014, 0.35], [0.006, 0.36], [0, 0.36]], { segments: 28 }));
  put("#4b4f54", (m) => box(m, [-0.006, 0.006], [0.24, 0.32], [0.022, 0.03], 0.003));
  put(BLACK, (m) => tube(m, curve([[0, 0.36, 0], [0.02, 0.42, -0.02], [0.08, 0.44, -0.06], [0.14, 0.3, -0.1], [0.16, 0.12, -0.12], [0.17, 0.004, -0.14]]), 0.006, { sides: 8 }));
}

function pro250(put) {
  put(BLACK, (m) => lathe(m, [[0, 0], [0.034, 0], [0.04, 0.01], [0.042, 0.07], [0.042, 0.07]], { segments: 36 }));
  put(BLACK, (m) => range(0, 0.06, 7).forEach((y) => lathe(m, [[0.043, y + 0.002], [0.043, y + 0.006]], { segments: 36 })));
  put(WHITE, (m) => lathe(m, [[0.04, 0.07], [0.04, 0.27], [0.036, 0.285], [0.02, 0.295], [0, 0.297]], { segments: 36 }));
  put(BLACK, (m) => lathe(m, [[0.009, 0], [0.009, 0.006], [0, 0.007]], { segments: 18, place: along([0, 0.23, 0.04], [0, 0, 1]) }));
  put("#4b4f54", (m) => lathe(m, [[0.0405, 0.11], [0.0405, 0.2]], { segments: 10, from: -0.35, to: 0.35 }));
}

function pro25d(put) {
  put(BLACK, (m) => {
    [-0.11, 0.11].forEach((x) => box(m, [x - 0.018, x + 0.018], [0, 0.022], [-0.12, 0.16], 0.006));
    box(m, [-0.11, 0.11], [0, 0.022], [-0.12, -0.08], 0.006);
  });
  put(STEEL, (m) => disc(m, 0, -0.1, 0.008, 0.02, 0.62, 18));
  put(GREY, (m) => box(m, [-0.025, 0.025], [0.44, 0.48], [-0.12, -0.06], 0.008));
  put(WHITE, (m) => box(m, [-0.055, 0.055], [0.36, 0.58], [-0.07, 0.04], 0.012));
  put(TEAL, (m) => frontPatch(m, [-0.045, 0.045], [0.38, 0.565], 0.0405));
  put("glossBlack", (m) => frontPatch(m, [-0.035, 0.035], [0.52, 0.55], 0.041));
  keys(put, [[-0.02, 0.49, 0.007], [0.02, 0.49, 0.007], [0, 0.45, 0.009]], 0.041);
  put(GREY, (m) => lathe(m, [[0.016, 0], [0.016, 0.012], [0, 0.015]], { segments: 18, place: along([0.055, 0.5, -0.01], [1, 0, 0]) }));
  shaft(put, 0, -0.01, 0.36, 0.13, 0.006);
}

/** The PRO400 column stand and its motor box; face = "ds" (teal panel), "pc" (grey with keypad) or "el" (compact black keypad). */
function pro400(put, { face, probe = true, h = 0.82 }) {
  put(BLACK, (m) => {
    [-0.14, 0.14].forEach((x) => box(m, [x - 0.025, x + 0.025], [0.012, 0.04], [-0.14, 0.2], 0.008));
    box(m, [-0.14, 0.14], [0.012, 0.04], [-0.14, -0.08], 0.008);
    box(m, [-0.035, 0.035], [0.04, h], [-0.14, -0.08], 0.008);
  });
  put(STEEL, (m) => [-0.14, 0.14].forEach((x) => [-0.12, 0.18].forEach((z) => disc(m, x, z, 0.014, 0, 0.014, 16))));
  put("#2a8a5a", (m) => frontPatch(m, [-0.02, 0.02], [h - 0.06, h - 0.02], -0.0795));
  const wide = face === "el" ? 0.11 : 0.14;
  const y0 = 0.4;
  const y1 = face === "el" ? 0.6 : 0.64;
  put(face === "pc" ? "#e4e1d8" : WHITE, (m) => box(m, [-wide, wide], [y0, y1], [-0.08, 0.16], 0.012));
  const fz = 0.16;
  if (face === "ds") {
    put(TEAL, (m) => frontPatch(m, [-wide + 0.02, wide - 0.02], [y0 + 0.02, y1 - 0.025], fz + 0.0015));
    put("#e6e8e8", (m) => frontPatch(m, [-0.06, 0.06], [y1 - 0.11, y1 - 0.04], fz + 0.002));
    put("glossBlack", (m) => frontPatch(m, [-0.045, 0.045], [y1 - 0.095, y1 - 0.06], fz + 0.0025));
    put("#e6e8e8", (m) => frontPatch(m, [-0.08, 0.08], [y0 + 0.06, y0 + 0.08], fz + 0.002));
    keys(put, [[-0.07, y0 + 0.04, 0.01], [0.07, y0 + 0.04, 0.01]], fz + 0.0015);
  } else if (face === "pc") {
    put("#cfd0cc", (m) => box(m, [-wide - 0.005, -wide + 0.12], [y0 + 0.01, y1 - 0.01], [fz, fz + 0.012], 0.008));
    put("glossBlack", (m) => frontPatch(m, [-wide + 0.015, -wide + 0.105], [y1 - 0.06, y1 - 0.03], fz + 0.0135));
    const list = [];
    range(-wide + 0.025, -wide + 0.095, 4).forEach((x) => range(y0 + 0.04, y1 - 0.09, 4).forEach((y) => list.push([x, y, 0.007, TEAL])));
    keys(put, list, fz + 0.012);
    put("#bdbbb2", (m) => [-0.02, 0.02, 0.06, 0.1].forEach((x) => box(m, [x, x + 0.012], [y0 + 0.05, y1 - 0.05], [fz, fz + 0.004], 0.002)));
  } else {
    put(BLACK, (m) => frontPatch(m, [-wide + 0.02, wide - 0.02], [y0 + 0.02, y1 - 0.02], fz + 0.0015));
    put("#3f8f3c", (m) => frontPatch(m, [-0.05, 0.05], [y1 - 0.06, y1 - 0.035], fz + 0.002));
    const list = [];
    range(-0.06, 0.06, 4).forEach((x) => range(y0 + 0.04, y1 - 0.09, 3).forEach((y) => list.push([x, y, 0.008, "#e9ecec"])));
    keys(put, list, fz + 0.0015);
  }
  if (probe) shaft(put, 0, 0.04, y0, 0.14, 0.011);
  else put(BLACK, (m) => disc(m, 0, 0.04, 0.025, y0 - 0.03, y0, 24));
}

function multiPrep(put) {
  const dShape = (m, r, y0, y1, back = -0.2) => {
    disc(m, 0, 0, r, y0, y1, 48);
    box(m, [-r, r], [y0, y1], [back, 0], 0.03);
  };
  put("#bfc3c5", (m) => dShape(m, 0.205, 0, 0.012));
  put(WHITE, (m) => dShape(m, 0.2, 0.012, 0.06));
  put(WHITE, (m) => box(m, [-0.2, 0.2], [0.06, 0.32], [-0.2, -0.05], 0.03));
  put("#2a2e31", (m) => lathe(m, [[0.17, 0.06], [0.17, 0.3]], { segments: 30, from: Math.PI, to: TAU }));
  put("#35393c", (m) => frontPatch(m, [-0.19, 0.19], [0.06, 0.3], -0.049));
  put("#c9cdd0", (m) => lathe(m, [[0, 0.1], [0.15, 0.1], [0.15, 0.108], [0, 0.108]], { segments: 36, from: 0, to: Math.PI }));
  const probes = range(0.35, Math.PI - 0.35, 6).map((a) => [Math.cos(a) * 0.115, 0.02 + Math.sin(a) * 0.07]);
  probes.forEach(([x, z]) => {
    put("glass", (m) => lathe(m, [[0, 0.075], [0.016, 0.08], [0.016, 0.22], [0.018, 0.225]], { segments: 18, place: (p, n) => [[p[0] + x, p[1], p[2] + z], n] }));
    put(STEEL, (m) => disc(m, x, z, 0.0045, 0.11, 0.27, 12));
    put(BLACK, (m) => disc(m, x, z, 0.012, 0.25, 0.29, 16));
  });
  put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => lathe(m, [[0.195, 0.06], [0.195, 0.3]], { segments: 40, from: 0, to: Math.PI }));
  put(WHITE, (m) => dShape(m, 0.2, 0.3, 0.42));
  put("#2b2f32", (m) => lathe(m, [[0.2, 0.3], [0.2, 0.31]], { segments: 40, from: 0, to: Math.PI, place: (p, n) => [[p[0] * 1.01, p[1], p[2] * 1.01], n] }));
  put(TEAL, (m) => placed(m, pose({ y: 0.42, z: 0.06, tiltX: 0.38 }), (mm) => box(mm, [-0.17, 0.17], [0, 0.012], [-0.06, 0.1], 0.02)));
  put("#d9e6dd", (m) => placed(m, pose({ y: 0.4235, z: 0.06, tiltX: 0.38 }), (mm) => box(mm, [-0.13, -0.02], [0.012, 0.014], [-0.04, 0.0], 0.004)));
  put("glossBlack", (m) => placed(m, pose({ y: 0.424, z: 0.06, tiltX: 0.38 }), (mm) => box(mm, [-0.12, -0.03], [0.014, 0.0155], [-0.035, -0.005], 0.003)));
  put("#e9ecec", (m) =>
    placed(m, pose({ y: 0.424, z: 0.06, tiltX: 0.38 }), (mm) =>
      range(0.04, 0.14, 4).forEach((x) => range(-0.04, 0.07, 4).forEach((z) => disc(mm, x, z, 0.008, 0.012, 0.017, 12))))
  );
}

const BUILDERS = {
  bioGen,
  multiPrep,
  pro25d,
  pro250,
  pro400ds: (put) => pro400(put, { face: "ds" }),
  pro400dsel: (put) => pro400(put, { face: "ds", probe: false }),
  pro400pc: (put) => pro400(put, { face: "pc" }),
  pro400pcel: (put) => pro400(put, { face: "el", probe: false }),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.pro400ds)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
