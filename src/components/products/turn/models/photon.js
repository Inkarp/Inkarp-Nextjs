// Photon etc. range, drawn from the product photos: ZephIR cameras, the
// L-EOS spectrometer in its cage, GRAND-EOS on its rail stand, IMA and LIMA
// hyperspectral microscope setups, IR VIVO and RIMA cabinets, LightIR and
// ClaIR. Label panels are plain colour; no lettering or logos.

import { cabinet, cable, painter } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe } from "./kit";
import { upright } from "./zeiss";

const BLACK = "#1e2022";
const WHITE = "#eef0f2";
const GREY = "#c4c8cc";
const STEEL = "steel";

/** A lens barrel pointing forward from (x, y, z). */
function lens(put, x, y, z, r, length, colour = BLACK) {
  put(colour, (m) => lathe(m, [[0, 0], [r, 0], [r, length * 0.4], [r * 1.1, length * 0.45], [r * 1.1, length], [r * 0.6, length]], { segments: 28, place: along([x, y, z], [0, 0, 1]) }));
  put("#3a4048", (m) => lathe(m, [[r * 0.6, length], [r * 0.45, length - 0.004], [0, length - 0.004]], { segments: 20, place: along([x, y, z], [0, 0, 1]) }));
}

function zephir(put, accent) {
  put("#2a2c2e", (m) => box(m, [-0.12, 0.12], [0, 0.15], [-0.08, 0.08], 0.02));
  put("aluminium", (m) => box(m, [-0.11, 0.02], [0.02, 0.13], [0.08, 0.085], 0.004));
  put(accent, (m) => frontPatch(m, [0.05, 0.1], [0.02, 0.13], 0.0805));
  put(accent, (m) => box(m, [-0.06, 0.04], [0.15, 0.154], [-0.03, 0.03], 0.003));
  lens(put, -0.045, 0.075, 0.085, 0.032, 0.07, accent === "#2f8fd6" ? "#2f8fd6" : BLACK);
}

function leos(put) {
  put(WHITE, (m) => box(m, [-0.18, 0.18], [0.02, 0.24], [-0.14, 0.14], 0.01));
  put(BLACK, (m) =>
    [-0.2, 0.2].forEach((x) =>
      [-0.16, 0.16].forEach((z) => {
        box(m, [x - 0.012, x + 0.012], [0, 0.27], [z - 0.012, z + 0.012], 0.004);
      })
    )
  );
  put(BLACK, (m) => [0.0, 0.26].forEach((y) => [-0.16, 0.16].forEach((z) => box(m, [-0.21, 0.21], [y, y + 0.014], [z - 0.012, z + 0.012], 0.004))));
  put(BLACK, (m) => [0.0, 0.26].forEach((y) => [-0.2, 0.2].forEach((x) => box(m, [x - 0.012, x + 0.012], [y, y + 0.014], [-0.17, 0.17], 0.004))));
  put("#3a3d40", (m) => box(m, [-0.18, 0.18], [0.245, 0.26], [-0.14, 0.14], 0.006));
  put("#2f8fd6", (m) => lathe(m, [[0, 0], [0.04, 0], [0.04, 0.06], [0, 0.06]], { segments: 24, place: along([0.18, 0.12, 0.0], [1, 0, 0]) }));
  put(STEEL, (m) => lathe(m, [[0.03, 0.06], [0.03, 0.09], [0, 0.09]], { segments: 20, place: along([0.18, 0.12, 0.0], [1, 0, 0]) }));
}

function grandEos(put) {
  put(GREY, (m) => box(m, [-0.06, 0.06], [0, 0.03], [-0.24, 0.1], 0.006));
  put("aluminium", (m) => box(m, [-0.03, 0.03], [0.03, 0.9], [-0.22, -0.16], 0.004));
  put(BLACK, (m) => box(m, [-0.1, 0.1], [0.7, 0.82], [-0.16, 0.02], 0.01));
  lens(put, 0, 0.64, -0.06, 0.04, 0.08);
  put(BLACK, (m) => box(m, [-0.12, 0.12], [0.36, 0.44], [-0.16, 0.06], 0.01));
  put(BLACK, (m) => disc(m, 0, -0.04, 0.03, 0.3, 0.36, 20));
  put(WHITE, (m) => box(m, [-0.14, 0.14], [0.18, 0.2], [-0.12, 0.14], 0.006));
  put(BLACK, (m) => [-0.12, 0.12].forEach((x) => box(m, [x - 0.01, x + 0.01], [0.03, 0.2], [-0.12, -0.1], 0.004)));
  put("#c8282e", (m) => frontPatch(m, [-0.06, -0.02], [0.78, 0.8], 0.0205));
}

/** Hyperspectral microscope setup: an upright microscope with the imaging units beside it. */
function hyperMicroscope(put, kind) {
  upright(put, { size: 1.1, fluorescence: true });
  if (kind === "ima") {
    cabinet(put, { at: [-0.42, 0], w: 0.36, d: 0.34, h: 0.22, body: BLACK, radius: 0.01, legs: { h: 0.06, colour: GREY, inset: 0.04 } });
    put(BLACK, (m) => box(m, [-0.42, -0.3], [0.28, 0.4], [-0.1, 0.0], 0.01));
    cabinet(put, { at: [0.42, -0.04], w: 0.22, d: 0.36, h: 0.4, body: BLACK, radius: 0.012, legs: { h: 0.01, colour: GREY, inset: 0.03 } });
    put("#c8282e", (m) => box(m, [-0.08, 0.04], [0.55, 0.62], [-0.18, -0.1], 0.006));
  } else {
    cabinet(put, { at: [-0.36, -0.02], w: 0.2, d: 0.2, h: 0.1, body: GREY, radius: 0.01, legs: { h: 0.01, colour: BLACK, inset: 0.03 } });
    cabinet(put, { at: [-0.6, 0.06], w: 0.18, d: 0.18, h: 0.09, body: "#2a2c2e", radius: 0.01, legs: { h: 0.01, colour: BLACK, inset: 0.03 }, patches: [{ x: [-0.06, 0.06], y: [0.04, 0.07], colour: "#c8282e" }] });
    put(BLACK, (m) => box(m, [-0.04, 0.04], [0.6, 0.66], [-0.12, -0.04], 0.012));
    put("#c8282e", (m) => disc(m, 0, -0.08, 0.02, 0.66, 0.68, 16));
    cable(put, BLACK, [[-0.5, 0.06, 0.06], [-0.4, 0.02, 0.12], [-0.2, 0.02, 0.1], [-0.05, 0.1, 0.0]], 0.004);
  }
}

function irVivo(put) {
  cabinet(put, { w: 0.6, d: 0.6, h: 0.82, body: WHITE, radius: 0.02, legs: { h: 0.015, colour: BLACK, inset: 0.05 }, patches: [{ x: [-0.28, 0.28], y: [0.15, 0.78], colour: BLACK }] });
  put("#2a2c2e", (m) => box(m, [-0.24, 0.24], [0.2, 0.55], [0.3, 0.315], 0.01));
  put(BLACK, (m) => box(m, [-0.12, 0.12], [0.5, 0.52], [0.315, 0.335], 0.006));
  put("glossBlack", (m) => frontPatch(m, [0.16, 0.24], [0.04, 0.1], 0.3005));
}

function rima(put) {
  cabinet(put, { w: 0.4, d: 0.5, h: 0.62, body: WHITE, radius: 0.04, legs: { h: 0.01, colour: BLACK, inset: 0.04 }, patches: [{ x: [-0.19, 0.12], y: [0.04, 0.6], colour: BLACK }] });
  cabinet(put, { at: [0.3, 0.12], w: 0.2, d: 0.24, h: 0.06, body: "#d9dcde", radius: 0.01, legs: null, patches: [{ x: [-0.08, 0.08], y: [0.01, 0.05], colour: "#3a3d40" }] });
}

function lightIr(put) {
  put("#3a3d40", (m) => box(m, [-0.16, 0.16], [0, 0.03], [-0.16, 0.16], 0.02));
  put("#2a2c2e", (m) => box(m, [-0.05, 0.05], [0.03, 0.3], [-0.14, -0.04], 0.006));
  put("#2a2c2e", (m) => box(m, [-0.12, 0.12], [0.3, 0.62], [-0.16, 0.08], 0.01));
  put("#e8c43a", (m) => [0.36, 0.42, 0.48].forEach((y) => frontPatch(m, [0.04, 0.09], [y, y + 0.03], 0.0805)));
  put("#9aa0a6", (m) => disc(m, 0, 0.02, 0.06, 0.03, 0.035, 30));
}

function clair(put) {
  cabinet(put, { w: 0.6, d: 0.5, h: 0.22, body: "#dfe2e5", radius: 0.03, legs: { h: 0.012, colour: BLACK, inset: 0.05 }, patches: [{ x: [0.12, 0.29], y: [0.02, 0.2], colour: BLACK }] });
  put("#dfe2e5", (m) => box(m, [-0.3, 0.1], [0.232, 0.3], [-0.25, 0.02], 0.03));
  put(BLACK, (m) => box(m, [-0.26, 0.04], [0.2, 0.25], [0.02, 0.25], 0.006));
  put("#e8c43a", (m) => [-0.2, 0.0].forEach((x) => frontPatch(m, [x, x + 0.04], [0.12, 0.15], 0.2505)));
}

const BUILDERS = {
  clair,
  grandEos,
  ima: (put) => hyperMicroscope(put, "ima"),
  irVivo,
  leos,
  lightIr,
  lima: (put) => hyperMicroscope(put, "lima"),
  rima,
  zephir17: (put) => zephir(put, "#a8262c"),
  zephir25: (put) => zephir(put, "#2f8fd6"),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.zephir17)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
