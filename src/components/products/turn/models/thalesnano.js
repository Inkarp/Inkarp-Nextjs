// ThalesNano flow chemistry range, drawn from the product photos: the
// H-Cube Advance (base unit, clear top module, pump and tablet) and H-Cube
// Mini Plus (clear front plate, raised screen, pump), the H-Genie II and
// H-Genie Lite hydrogen generators, the Phoenix II flow reactor, the
// Phoenix and H-Genie platform, and the PhotoCube Plus. Reagent bottles are
// left out. No lettering, logos or readings.

import { cabinet, glassBox, painter, range, sidePatch, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, placed, pose } from "./kit";

const WHITE = "#f2f3f4";
const NAVY = "#24365e";
const GREEN = "#2f8a4f";

function knob(put, x, y, z, r = 0.014, colour = "#d8dadc") {
  put(colour, (m) => lathe(m, [[r, 0], [r, r * 0.7], [r * 0.85, r * 0.9], [0, r]], { segments: 20, place: along([x, y, z], [0, 0, 1]) }));
}

/** The small pump unit: white housing, navy front and the pump head. */
function pump(put, x, z, s = 1) {
  const c = cabinet(put, { w: 0.13 * s, d: 0.2 * s, h: 0.17 * s, at: [x, z], body: WHITE, radius: 0.012 });
  put(NAVY, (m) => frontPatch(m, [x - 0.058 * s, x + 0.058 * s], [0.008, 0.165 * s], c.front + 0.0015));
  put("#e9ebec", (m) => lathe(m, [[0.032 * s, 0], [0.032 * s, 0.02], [0.026 * s, 0.026], [0, 0.026]], { segments: 26, place: along([x, 0.085 * s, c.front], [0, 0, 1]) }));
  put("steel", (m) => lathe(m, [[0.012 * s, 0.026], [0.012 * s, 0.034], [0, 0.034]], { segments: 16, place: along([x, 0.085 * s, c.front], [0, 0, 1]) }));
}

/** A tablet on a fold-out stand, leaning back. */
function tablet(put, x, z, w = 0.24, h = 0.16) {
  put("#2a2c2f", (m) => placed(m, pose({ x, y: 0.01, z, tiltX: -0.35 }), (mm) => box(mm, [-w / 2, w / 2], [0, h], [-0.008, 0.004], 0.01)));
  put("glossBlack", (m) => placed(m, pose({ x, y: 0.01, z, tiltX: -0.35 }), (mm) => frontPatch(mm, [-w / 2 + 0.012, w / 2 - 0.012], [0.012, h - 0.012], 0.0045)));
  put("#3a3d40", (m) => placed(m, pose({ x, y: 0, z: z - 0.03, tiltX: 0.5 }), (mm) => box(mm, [-0.04, 0.04], [0, 0.09], [-0.004, 0.004], 0.003)));
}

function hCubeAdvance(put) {
  const c = cabinet(put, { w: 0.38, d: 0.4, h: 0.22, body: "#dcdedf", radius: 0.02, legs: { h: 0.012, colour: "#3a3c3e", inset: 0.04 } });
  put("#c9ccce", (m) => frontPatch(m, [-0.17, 0.17], [0.03, 0.06], c.front + 0.0015));
  put("#cfc3ad", (m) => box(m, [-0.18, 0.18], [c.top, c.top + 0.02], [-0.19, 0.19], 0.012));
  glassBox(put, [-0.17, 0.17], [c.top + 0.02, c.top + 0.22], [-0.18, 0.16], { frame: "#cfc3ad", posts: "#bdb19a", alpha: 0.18 });
  put("#cdbfa8", (m) => box(m, [-0.12, 0.06], [c.top + 0.03, c.top + 0.17], [-0.14, 0.02], 0.01));
  put("steel", (m) => range(-0.09, 0.03, 3).forEach((x) => disc(m, x, 0.05, 0.012, c.top + 0.04, c.top + 0.16, 16)));
  put("steel", (m) => [-0.08, 0.08].forEach((x) => disc(m, x, -0.01, 0.006, c.top + 0.22, c.top + 0.27, 10)));
  put("steel", (m) => box(m, [-0.086, 0.086], [c.top + 0.264, c.top + 0.276], [-0.016, -0.004], 0.004));
  pump(put, -0.31, 0.06);
  tablet(put, 0.33, 0.17);
}

function hCubeMini(put) {
  const c = cabinet(put, { w: 0.36, d: 0.3, h: 0.25, body: WHITE, radius: 0.02 });
  put("#e3e6e8", (m) => frontPatch(m, [-0.16, 0.16], [0.02, 0.23], c.front + 0.0015));
  put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => box(m, [-0.165, 0.165], [0.015, 0.235], [c.front, c.front + 0.01], 0.006));
  put("#a9adb1", (m) => box(m, [-0.03, 0.04], [0.06, 0.13], [c.front + 0.01, c.front + 0.04], 0.004));
  [[-0.13, 0.2], [0.13, 0.2]].forEach(([x, y]) => knob(put, x, y, c.front + 0.01, 0.02, "#f4f5f6"));
  put("steel", (m) => lathe(m, [[0.003, 0], [0.003, 0.08]], { segments: 8, place: along([0.04, 0.12, c.front + 0.012], [1, 0.6, 0]) }));
  put(NAVY, (m) => placed(m, pose({ y: c.top, z: -0.1, tiltX: -0.18 }), (mm) => box(mm, [-0.16, 0.16], [0, 0.2], [-0.012, 0.012], 0.012)));
  put("glossBlack", (m) => placed(m, pose({ y: c.top, z: -0.1, tiltX: -0.18 }), (mm) => frontPatch(mm, [-0.145, 0.145], [0.015, 0.185], 0.0125)));
  pump(put, 0.29, 0.03, 0.9);
}

function hGenie(put, { at = [0, 0], s = 1 } = {}) {
  const [cx, cz] = at;
  const c = cabinet(put, { w: 0.4 * s, d: 0.36 * s, h: 0.4 * s, at, body: WHITE, radius: 0.04 * s, legs: { h: 0.014, colour: "#2a2c2e", inset: 0.05 * s } });
  const X = (v) => cx + v * s;
  const Y = (v) => c.lift + v * s;
  put("glossBlack", (m) => frontPatch(m, [X(-0.14), X(0.07)], [Y(0.17), Y(0.32)], c.front + 0.0015));
  put("#cfd3d6", (m) => box(m, [X(0.11), X(0.135)], [Y(0.11), Y(0.32)], [c.front - 0.002, c.front + 0.004], 0.006));
  knob(put, X(0.125), Y(0.06), c.front, 0.012 * s, "#c9ccd0");
  put("#3a8fd6", (m) => frontPatch(m, [X(-0.15), X(-0.11)], [Y(0.06), Y(0.1)], c.front + 0.0015));
  put("#c9ccd0", (m) => range(-0.08, 0.08, 3).forEach((x) => disc(m, X(x), cz - 0.08 * s, 0.012 * s, c.top, c.top + 0.02, 14)));
  return c;
}

function hGenieLite(put) {
  const c = cabinet(put, { w: 0.42, d: 0.4, h: 0.3, body: "#7ea7d4", radius: 0.05, legs: { h: 0.012, colour: "#2a2c2e", inset: 0.05 } });
  put(WHITE, (m) => box(m, [-0.21, 0.21], [c.top - 0.004, c.top + 0.04], [-0.2, 0.2], 0.05));
  put("#dfe8f2", (m) => frontPatch(m, [-0.1, 0.1], [0.16, 0.29], c.front + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [-0.085, 0.085], [0.175, 0.275], c.front + 0.002));
  put("#a9c4e4", (m) => frontPatch(m, [0.13, 0.16], [0.08, 0.27], c.front + 0.0015));
  put("steel", (m) => disc(m, 0.02, -0.02, 0.06, c.top + 0.04, c.top + 0.055, 32));
  put("#5c6166", (m) => disc(m, 0.02, -0.02, 0.04, c.top + 0.055, c.top + 0.06, 24));
  put("#c9ccd0", (m) => [-0.12, -0.08].forEach((x) => disc(m, x, -0.12, 0.012, c.top + 0.04, c.top + 0.06, 14)));
  put("#d0d4d8", (m) => sidePatch(m, -0.2105, [0.1, 0.22], [-0.12, 0.1], -1));
}

function phoenix(put, { at = [0, 0], s = 1 } = {}) {
  const [cx, cz] = at;
  const X = (v) => cx + v * s;
  const Z = (v) => cz + v * s;
  const base = cabinet(put, { w: 0.36 * s, d: 0.4 * s, h: 0.16 * s, at, body: WHITE, radius: 0.015 });
  [-0.07, 0.07].forEach((x) => put(GREEN, (m) => frontPatch(m, [X(x - 0.045), X(x + 0.045)], [0.03 * s, 0.1 * s], base.front + 0.0015)));
  [-0.13, 0.13].forEach((x) => knob(put, X(x), 0.065 * s, base.front, 0.01 * s, "#c9ccd0"));
  put("steel", (m) => box(m, [X(-0.16), X(0.16)], [base.top, base.top + 0.02 * s], [Z(-0.02), Z(0.19)], 0.01));
  put("#3a3d40", (m) => box(m, [X(-0.14), X(0.14)], [base.top + 0.02 * s, base.top + 0.024 * s], [Z(0.0), Z(0.17)], 0.008));
  put(WHITE, (m) => box(m, [X(-0.15), X(0.15)], [base.top, base.top + 0.5 * s], [Z(-0.2), Z(-0.02)], 0.015));
  const fz = Z(-0.02);
  put("steel", (m) => frontPatch(m, [X(-0.13), X(0.13)], [base.top + 0.03 * s, base.top + 0.2 * s], fz + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [X(-0.115), X(0.115)], [base.top + 0.045 * s, base.top + 0.185 * s], fz + 0.002));
  put("#2a2c2f", (m) => range(base.top + 0.25 * s, base.top + 0.44 * s, 8).forEach((y) => lathe(m, [[0.004 * s, 0], [0.004 * s, 0.002], [0, 0.002]], { segments: 10, place: along([X(0), y, fz], [0, 0, 1]) })));
  put("#c9ccd0", (m) => sidePatch(m, X(0.151), [base.top + 0.05 * s, base.top + 0.42 * s], [Z(-0.16), Z(-0.06)], 1));
  put("#d7dadd", (m) => box(m, [X(0.15), X(0.2)], [base.top + 0.1 * s, base.top + 0.4 * s], [Z(-0.2), Z(-0.12)], 0.01));
}

function platform(put) {
  phoenix(put, { at: [0, -0.3], s: 0.85 });
  hGenie(put, { at: [0.05, 0.28], s: 0.75 });
  const small = (x, z, w, d, h, face) => {
    const c = cabinet(put, { w, d, h, at: [x, z], body: WHITE, radius: 0.012 });
    if (face) put(face, (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [0.03, h - 0.02], c.front + 0.0015));
    return c;
  };
  small(-0.38, -0.25, 0.18, 0.16, 0.09, "#d9dcde");
  small(0.38, -0.25, 0.14, 0.14, 0.09, "#8d949a");
  const g = small(-0.38, 0.3, 0.18, 0.12, 0.2, "#dfe7d6");
  put(GREEN, (m) => frontPatch(m, [-0.44, -0.36], [0.08, 0.17], g.front + 0.002));
  pump(put, 0.4, 0.3, 0.75);
}

function photocube(put) {
  const b = wedge(put, { w: 0.32, d: 0.44, back: 0.22, front: 0.1, crease: 0.42, colour: WHITE, radius: 0.03, screen: false, foot: "#3a3d40", footH: 0.012 });
  const c = -0.22 + 0.44 * 0.42;
  put("#2a2c2f", (m) => b.patch(m, [-0.14, 0.1], [c + 0.02, 0.2], 0.015));
  put("glossBlack", (m) => b.patch(m, [-0.13, 0.09], [c + 0.03, 0.19], 0.016));
  put("#c9ccd0", (m) => lathe(m, [[0.022, 0], [0.022, 0.006], [0.014, 0.008], [0, 0.008]], { segments: 20, place: along([0.11, 0.055, 0.22], [0, 0, 1]) }));
  put(WHITE, (m) => box(m, [-0.13, 0.13], [0.232, 0.3], [-0.2, -0.04], 0.012));
  put("#e4e6e8", (m) => placed(m, pose({ y: 0.3, z: -0.12, tiltX: -0.12 }), (mm) => box(mm, [-0.12, 0.12], [0, 0.02], [-0.08, 0.08], 0.01)));
  [-0.055, 0.055].forEach((x) => {
    put("#2a2c2f", (m) => disc(m, x, -0.12, 0.042, 0.315, 0.335, 30));
    put("#0e0f10", (m) => disc(m, x, -0.12, 0.026, 0.335, 0.337, 24));
  });
}

const BUILDERS = {
  hCubeAdvance,
  hCubeMini,
  hGenie2: (put) => hGenie(put),
  hGenieLite,
  phoenix2: (put) => phoenix(put),
  platform,
  photocube,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.phoenix2)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
