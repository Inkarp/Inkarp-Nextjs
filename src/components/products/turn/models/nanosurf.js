// Nanosurf range, drawn from the product photos: the orange hexagonal AFM
// heads (DriveAFM, FlexAFM, CoreAFM), the Flex-Mount frame, the Naio
// instruments on their controller base, LensAFM and NaniteAFM modules, and
// the granite-based Alphacen 300 and industrial system. The laptops shown
// beside the Naio instruments are not drawn. No lettering or logos.

import { cable, painter, range } from "./archetypes";
import { box, collector, describe, disc, frontPatch, lathe, MATERIALS, rod } from "./kit";

const ORANGE = "#e2642c";
const BLACK = "#1d1f21";
const GRANITE = "#6c7073";
const STEEL = "steel";

/** A hexagonal slab (flat faces front and back) from y0 to y1. */
function hex(put, colour, x, z, r, y0, y1, top = true) {
  put(colour, (m) => lathe(m, [[0, y0], [r, y0], [r, y0], [r, y1], ...(top ? [[r, y1], [0, y1]] : [])], { segments: 6, place: (p, n) => [[p[0] + x, p[1], p[2] + z], n] }));
}

function driveAfm(put) {
  hex(put, BLACK, 0, 0, 0.2, 0, 0.05);
  hex(put, ORANGE, 0, 0, 0.22, 0.05, 0.12);
  put("#c9542a", (m) => lathe(m, [[0.12, 0.1201], [0.06, 0.1201]], { segments: 6 }));
  put("#3a3d40", (m) => disc(m, 0, 0, 0.05, 0.1, 0.122, 30));
  put("#2a2c2e", (m) => [-0.04, 0.0, 0.04].forEach((x) => frontPatch(m, [x - 0.012, x + 0.012], [0.02, 0.035], 0.1735)));
}

function flexAfm(put) {
  hex(put, BLACK, 0, 0, 0.16, 0, 0.1);
  put(BLACK, (m) =>
    range(0, Math.PI * 2, 37)
      .slice(0, 36)
      .forEach((a) => {
        const [c, s] = [Math.cos(a), Math.sin(a)];
        box(m, [c * 0.17 - 0.004, c * 0.17 + 0.004], [0.02, 0.09], [s * 0.17 - 0.004, s * 0.17 + 0.004], 0.001);
      })
  );
  hex(put, ORANGE, 0, 0, 0.19, 0.1, 0.13);
  put("#3a3d40", (m) => box(m, [-0.04, 0.04], [0.13, 0.133], [-0.05, 0.03], 0.004));
  put(BLACK, (m) => [-1, 1].forEach((s) => disc(m, s * 0.14, -0.06, 0.012, 0.13, 0.2, 14)));
  put(BLACK, (m) => box(m, [-0.08, 0.08], [0.0, 0.08], [0.12, 0.2], 0.01));
  put("#2a2c2e", (m) => disc(m, 0, 0.18, 0.035, 0.08, 0.16, 24));
  put(STEEL, (m) => rod(m, [0, 0.0, 0.18], [0, -0.02, 0.18], 0.006, 10));
}

function coreAfm(put) {
  put(BLACK, (m) => box(m, [-0.25, 0.25], [0, 0.22], [-0.22, 0.22], 0.02));
  put(BLACK, (m) => [-0.27, 0.25].forEach((x) => box(m, [x, x + 0.02], [0.06, 0.18], [-0.08, 0.08], 0.006)));
  put("#9aa0a6", (m) => lathe(m, [[0.025, 0], [0.025, 0.012], [0, 0.014]], { segments: 22, place: (p, n) => [[p[0], p[2] + 0.12, p[1] + 0.22], [n[0], n[2], n[1]]] }));
  put({ ...MATERIALS.glass, alpha: 0.18 }, (m) => box(m, [-0.21, 0.21], [0.22, 0.4], [-0.19, 0.19], 0.01));
  put(BLACK, (m) => box(m, [-0.22, 0.22], [0.395, 0.41], [-0.2, 0.2], 0.01));
  put(STEEL, (m) => disc(m, 0, 0, 0.03, 0.22, 0.36, 20));
  hex(put, ORANGE, 0, 0, 0.12, 0.41, 0.47);
}

function flexMount(put) {
  put(BLACK, (m) => box(m, [-0.22, 0.22], [0, 0.03], [-0.2, 0.2], 0.01));
  put(BLACK, (m) => box(m, [-0.09, 0.09], [0.03, 0.4], [-0.18, -0.1], 0.01));
  put(BLACK, (m) => box(m, [-0.09, 0.09], [0.32, 0.4], [-0.18, 0.04], 0.01));
  put(ORANGE, (m) => box(m, [-0.05, 0.05], [0.25, 0.32], [-0.04, 0.04], 0.008));
  put("#3a3d40", (m) => box(m, [-0.08, 0.08], [0.03, 0.1], [-0.08, 0.08], 0.008));
  put(STEEL, (m) => box(m, [-0.06, 0.06], [0.1, 0.11], [-0.06, 0.06], 0.004));
  put("#c8282e", (m) => frontPatch(m, [0.1, 0.14], [0.008, 0.022], 0.2005));
}

function naio(put, stm) {
  put(BLACK, (m) => box(m, [-0.1, 0.1], [0.008, 0.05], [-0.1, 0.1], 0.015));
  put("#3a3d40", (m) => [-0.08, 0.08].forEach((x) => [-0.08, 0.08].forEach((z) => disc(m, x, z, 0.01, 0, 0.008, 12))));
  if (stm) {
    put(BLACK, (m) => disc(m, 0, 0, 0.05, 0.05, 0.07, 30));
    put(ORANGE, (m) => disc(m, 0, 0, 0.035, 0.07, 0.085, 30));
    put(STEEL, (m) => disc(m, 0, 0, 0.012, 0.085, 0.095, 16));
  } else {
    put(ORANGE, (m) => box(m, [-0.045, 0.045], [0.05, 0.12], [-0.05, 0.04], 0.01));
    put(BLACK, (m) => box(m, [-0.035, 0.035], [0.12, 0.13], [-0.04, 0.03], 0.006));
    put(STEEL, (m) => box(m, [-0.02, 0.02], [0.05, 0.08], [0.04, 0.06], 0.004));
  }
  cable(put, BLACK, [[0.1, 0.03, -0.05], [0.18, 0.02, -0.1], [0.24, 0.01, -0.16]], 0.005);
}

function lensAfm(put) {
  put(ORANGE, (m) => box(m, [-0.03, 0.03], [0, 0.03], [-0.08, 0.02], 0.008));
  put(BLACK, (m) => box(m, [-0.032, 0.032], [0, 0.034], [0.02, 0.07], 0.008));
  put(BLACK, (m) => box(m, [-0.012, 0.012], [0.008, 0.014], [0.07, 0.09], 0.002));
  cable(put, BLACK, [[0, 0.015, -0.08], [0, 0.02, -0.12], [0.03, 0.02, -0.16]], 0.004);
}

function naniteAfm(put) {
  put(ORANGE, (m) => box(m, [-0.035, 0.035], [0.02, 0.14], [-0.02, 0.02], 0.008));
  put(BLACK, (m) => box(m, [-0.03, 0.03], [0.0, 0.02], [-0.018, 0.018], 0.006));
  put(BLACK, (m) => box(m, [-0.025, 0.025], [0.14, 0.17], [-0.018, 0.018], 0.006));
  cable(put, BLACK, [[0.0, 0.17, 0], [0.0, 0.22, -0.01], [-0.03, 0.27, -0.04]], 0.006);
}

/** Granite base on black feet, rails and a stage, a bracket with the scan head. */
function alphacen(put) {
  put(BLACK, (m) => [-0.3, 0.3].forEach((x) => [-0.18, 0.18].forEach((z) => box(m, [x - 0.04, x + 0.04], [0, 0.04], [z - 0.04, z + 0.04], 0.008))));
  put(GRANITE, (m) => box(m, [-0.4, 0.4], [0.04, 0.12], [-0.26, 0.26], 0.01));
  put(GRANITE, (m) => box(m, [0.32, 0.38], [0.12, 0.16], [-0.24, 0.24], 0.006));
  put(STEEL, (m) => box(m, [-0.18, 0.12], [0.12, 0.14], [-0.12, 0.12], 0.004));
  put("#d9dcde", (m) => box(m, [-0.12, 0.06], [0.14, 0.16], [-0.08, 0.08], 0.004));
  put(GRANITE, (m) => box(m, [-0.38, -0.3], [0.12, 0.38], [-0.12, 0.1], 0.008));
  put(GRANITE, (m) => box(m, [-0.38, 0.0], [0.34, 0.4], [-0.08, 0.06], 0.008));
  put(BLACK, (m) => box(m, [-0.06, 0.0], [0.24, 0.34], [-0.04, 0.02], 0.006));
  put(ORANGE, (m) => box(m, [-0.05, -0.01], [0.3, 0.33], [0.02, 0.025], 0.002));
}

function industrial(put) {
  put(BLACK, (m) => [-0.28, 0.28].forEach((x) => [-0.22, 0.22].forEach((z) => box(m, [x - 0.05, x + 0.05], [0, 0.34], [z - 0.05, z + 0.05], 0.01))));
  put(GRANITE, (m) => box(m, [-0.36, 0.36], [0.34, 0.48], [-0.3, 0.3], 0.01));
  put(GRANITE, (m) => [-0.34, 0.26].forEach((x) => box(m, [x, x + 0.08], [0.48, 0.9], [-0.22, -0.08], 0.01)));
  put(GRANITE, (m) => box(m, [-0.34, 0.34], [0.84, 0.94], [-0.22, -0.08], 0.01));
  put(BLACK, (m) => box(m, [-0.2, 0.2], [0.48, 0.52], [-0.2, 0.24], 0.008));
  put(BLACK, (m) => box(m, [-0.12, 0.12], [0.52, 0.56], [-0.1, 0.14], 0.008));
  put("#3a3d40", (m) => box(m, [-0.05, 0.05], [0.66, 0.84], [-0.08, 0.0], 0.008));
  put(BLACK, (m) => range(-0.18, 0.18, 4).forEach((x) => box(m, [x - 0.02, x + 0.02], [0.48, 0.5], [0.2, 0.3], 0.004)));
}

const BUILDERS = {
  alphacen,
  coreAfm,
  driveAfm,
  flexMount,
  flexAfm,
  industrial,
  lensAfm,
  naniteAfm,
  naioAfm: (put) => naio(put, false),
  naioStm: (put) => naio(put, true),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.driveAfm)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
