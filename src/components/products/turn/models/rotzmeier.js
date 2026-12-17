// Rotzmeier stainless safety containers, drawn from the product photos as
// the groups they show: safety cans with orange handles and spout levers,
// barrels with their orange bands, gauge tubes and taps, canisters, the
// safety funnels on cans and plastic drums, the UN transport containers,
// and a spread of accessories. Hazard labels and lettering are left off.

import { painter } from "./archetypes";
import { along, box, collector, curve, describe, disc, lathe, MATERIALS, moveTo, rod, torus, tube } from "./kit";

const STEEL = { ...MATERIALS.steel, color: [0.8, 0.81, 0.83] };
const ORANGE = "#e2611c";
const BLACK = "#1e2022";

/** A safety can: round body, shoulder, neck, orange band and handle, black spout lever. */
function can(put, x, z, r, h, { lever = true, handle = true } = {}) {
  put(STEEL, (m) => lathe(m, [[0, 0], [r * 0.96, 0], [r, h * 0.04], [r, h * 0.62], [r * 0.9, h * 0.7], [r * 0.32, h * 0.86], [r * 0.24, h * 0.9], [r * 0.24, h], [0, h]], { segments: 40, place: moveTo(x, 0, z) }));
  put(ORANGE, (m) => lathe(m, [[r * 1.02, h * 0.2], [r * 1.02, h * 0.28]], { segments: 40, place: moveTo(x, 0, z) }));
  if (handle) put(ORANGE, (m) => tube(m, curve([[x + r * 0.8, h * 0.62, z - r * 0.1], [x + r * 1.5, h * 0.66, z - r * 0.1], [x + r * 1.5, h * 0.94, z - r * 0.1], [x + r * 0.4, h * 0.96, z - r * 0.1]]), Math.max(0.006, r * 0.08), { sides: 8 }));
  if (lever) {
    put(STEEL, (m) => rod(m, [x, h, z], [x - r * 0.2, h * 1.12, z], r * 0.07, 10));
    put(BLACK, (m) => rod(m, [x - r * 0.2, h * 1.12, z], [x + r * 1.1, h * 1.18, z], r * 0.08, 10));
  }
}

/** A barrel: straight body with rolled rings, orange band, optional gauge tube and tap. */
function barrel(put, x, z, r, h, { gauge = false, tap = false } = {}) {
  put(STEEL, (m) => lathe(m, [[0, 0], [r * 0.95, 0], [r, h * 0.03], [r, h * 0.97], [r * 0.95, h], [0, h]], { segments: 44, place: moveTo(x, 0, z) }));
  put(STEEL, (m) => [0.1, 0.9].forEach((f) => torus(m, r, r * 0.025, { segments: 44, sides: 8, place: moveTo(x, h * f, z) })));
  put(ORANGE, (m) => lathe(m, [[r * 1.015, h * 0.36], [r * 1.015, h * 0.44]], { segments: 44, place: moveTo(x, 0, z) }));
  put(STEEL, (m) => disc(m, x - r * 0.4, z, r * 0.14, h, h + 0.02, 18));
  put(STEEL, (m) => rod(m, [x + r * 0.3, h, z], [x + r * 0.3, h + 0.05, z], 0.006, 8));
  if (gauge) {
    put({ ...MATERIALS.glass, alpha: 0.4 }, (m) => disc(m, x - r * 0.72, z + r * 0.72, 0.01, h * 0.12, h * 0.86, 12));
    put(STEEL, (m) => [0.1, 0.88].forEach((f) => rod(m, [x - r * 0.66, h * f, z + r * 0.66], [x - r * 0.74, h * f, z + r * 0.74], 0.008, 8)));
  }
  if (tap) put(STEEL, (m) => lathe(m, [[0.012, 0], [0.012, 0.05], [0.016, 0.05], [0.016, 0.07], [0, 0.07]], { segments: 14, place: along([x, h * 0.08, z + r], [0, -0.4, 1]) }));
}

/** A canister: upright box with pressed panel, handle bar and screw spout. */
function canister(put, x, z, w, d, h) {
  put(STEEL, (m) => box(m, [x - w / 2, x + w / 2], [0, h], [z - d / 2, z + d / 2], 0.02));
  put({ ...STEEL, color: [0.72, 0.73, 0.75] }, (m) => box(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [h * 0.12, h * 0.78], [z + d / 2, z + d / 2 + 0.004], 0.01));
  put(STEEL, (m) => [-1, 1].forEach((s) => box(m, [x + s * w * 0.2 - 0.008, x + s * w * 0.2 + 0.008], [h, h + 0.05], [z - 0.008, z + 0.008], 0.004)));
  put(STEEL, (m) => box(m, [x - w * 0.22, x + w * 0.22], [h + 0.04, h + 0.056], [z - 0.012, z + 0.012], 0.006));
  put(STEEL, (m) => lathe(m, [[0.022, 0], [0.022, 0.04], [0.026, 0.045], [0.026, 0.06], [0, 0.06]], { segments: 18, place: along([x + w * 0.38, h - 0.01, z], [0.5, 1, 0]) }));
}

/** A safety funnel standing at (x, y, z): cone, stem and flame-arrester rim. */
function funnel(put, x, y, z, r) {
  put(STEEL, (m) => lathe(m, [[r * 0.18, y], [r * 0.18, y + r * 0.5], [r * 0.95, y + r * 1.2], [r, y + r * 1.35], [r * 0.9, y + r * 1.35], [r * 0.15, y + r * 0.55]], { segments: 36, place: moveTo(x, 0, z) }));
}

function cans(put) {
  [[-0.32, 0.06, 0.05, 0.16], [-0.18, -0.02, 0.06, 0.22], [-0.02, -0.1, 0.075, 0.32], [0.18, -0.14, 0.08, 0.4], [0.3, 0.02, 0.06, 0.24], [0.42, 0.1, 0.05, 0.18]].forEach(([x, z, r, h]) => can(put, x, z, r, h));
}

function barrels(put) {
  barrel(put, -0.02, -0.16, 0.16, 0.6, { gauge: true });
  barrel(put, -0.3, 0.1, 0.12, 0.26, { gauge: true });
  barrel(put, 0.14, 0.0, 0.13, 0.34, { tap: true });
  barrel(put, 0.36, 0.12, 0.11, 0.24);
}

function canisters(put) {
  canister(put, -0.18, -0.12, 0.32, 0.14, 0.4);
  canister(put, 0.2, -0.08, 0.24, 0.12, 0.42);
  canister(put, -0.02, 0.08, 0.22, 0.1, 0.3);
  canister(put, 0.2, 0.18, 0.2, 0.09, 0.24);
}

function funnels(put) {
  can(put, -0.34, 0.02, 0.06, 0.22, { lever: false });
  funnel(put, -0.34, 0.2, 0.02, 0.07);
  barrel(put, -0.06, -0.14, 0.12, 0.3);
  funnel(put, -0.06, 0.3, -0.14, 0.1);
  put(BLACK, (m) => box(m, [0.1, 0.3], [0, 0.32], [0.0, 0.16], 0.03));
  funnel(put, 0.16, 0.32, 0.08, 0.06);
  put("#244a9c", (m) => lathe(m, [[0, 0], [0.11, 0], [0.12, 0.02], [0.12, 0.34], [0.1, 0.36], [0, 0.36]], { segments: 40, place: moveTo(0.42, 0, -0.06) }));
  put("#244a9c", (m) => [0.1, 0.28].forEach((y) => torus(m, 0.12, 0.008, { segments: 40, sides: 6, place: moveTo(0.42, y, -0.06) })));
  funnel(put, 0.42, 0.36, -0.06, 0.08);
}

function transport(put) {
  barrel(put, 0.0, -0.18, 0.13, 0.56);
  put("#3a3c3e", (m) => [[-0.09, -0.27], [0.09, -0.27], [-0.09, -0.09], [0.09, -0.09]].forEach(([x, z]) => disc(m, x, z, 0.02, 0, 0.02, 12)));
  [[-0.38, 0.12, 0.05, 0.16], [-0.26, 0.04, 0.06, 0.22], [-0.12, 0.06, 0.07, 0.3]].forEach(([x, z, r, h]) => can(put, x, z, r, h, { lever: false }));
  canister(put, 0.26, -0.1, 0.26, 0.12, 0.44);
  canister(put, 0.3, 0.12, 0.24, 0.12, 0.3);
}

function accessories(put) {
  put(STEEL, (m) => lathe(m, [[0, 0], [0.07, 0], [0.075, 0.005], [0.075, 0.08], [0.082, 0.085], [0.07, 0.085], [0.07, 0.01]], { segments: 36, place: moveTo(-0.24, 0, 0.1) }));
  put(STEEL, (m) => tube(m, curve([[-0.31, 0.06, 0.1], [-0.3, 0.16, 0.1], [-0.18, 0.16, 0.1], [-0.17, 0.06, 0.1]]), 0.004, { sides: 6 }));
  funnel(put, 0.0, 0.0, 0.14, 0.07);
  put({ ...STEEL, color: [0.62, 0.64, 0.66] }, (m) => lathe(m, [[0.04, 0], [0.04, 0.2]], { segments: 30, place: along([0.12, 0.04, -0.12], [1, 0, 0.3]) }));
  put("#c9c6bf", (m) =>
    [-0.06, 0.06].forEach((dz) => {
      box(m, [0.18, 0.4], [0, 0.04], [0.06 + dz - 0.03, 0.06 + dz + 0.03], 0.006);
      [0.18, 0.37].forEach((x) => box(m, [x, x + 0.03], [0.04, 0.09], [0.06 + dz - 0.03, 0.06 + dz + 0.03], 0.006));
    })
  );
  put("#3b3e41", (m) => disc(m, -0.12, -0.16, 0.1, 0, 0.012, 40));
  put("#8a8f94", (m) => disc(m, -0.12, -0.16, 0.09, 0.012, 0.014, 40));
  put(STEEL, (m) => rod(m, [-0.38, 0.02, -0.12], [-0.22, 0.02, -0.12], 0.016, 16));
  put(STEEL, (m) => rod(m, [-0.38, 0.02, -0.12], [-0.4, 0.1, -0.12], 0.016, 16));
  put(BLACK, (m) => lathe(m, [[0.05, 0], [0.07, 0.06], [0.07, 0.07], [0, 0.07]], { segments: 6, place: moveTo(0.3, 0, -0.18) }));
}

const BUILDERS = { accessories, barrels, canisters, cans, funnels, transport };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.cans)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
