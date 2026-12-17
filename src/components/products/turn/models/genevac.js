// SP Genevac evaporators, drawn from the product photos: the EZ-2 4.0
// (long white body, dark lid, screen tower with its lit cold trap), the EZ-2
// Bionic (lid raised), the HT Series 3i cabinet, the miVac 2 set (
// concentrator, cold trap, pump and controller), and the Rocket Synergy 2
// with its slotted lid and glass trap. Screens are left blank; no
// lettering, logos or readings.

import { cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, placed, pose } from "./kit";

const WHITE = "#f1f2f3";
const DARK = "#26292d";
const NAVY = "#1f2a3c";
const TRAP = { ...MATERIALS.glass, color: [0.45, 0.62, 1], alpha: 0.55 };

/** The screen tower at x: white column, tilted touchscreen near the top, lit cold-trap window below. */
function tower(put, x, z, { w = 0.15, d = 0.22, h = 0.5, trap = true } = {}) {
  const c = cabinet(put, { w, d, h, at: [x, z], body: WHITE, radius: 0.02 });
  const at = pose({ x, y: h - 0.17, z: c.front - 0.01, tiltX: -0.25 });
  put(NAVY, (m) => placed(m, at, (mm) => box(mm, [-w / 2 + 0.01, w / 2 - 0.01], [0, 0.15], [-0.01, 0.01], 0.012)));
  put("glossBlack", (m) => placed(m, at, (mm) => frontPatch(mm, [-w / 2 + 0.02, w / 2 - 0.02], [0.012, 0.14], 0.0105)));
  if (trap) {
    put("#1a2a4a", (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [0.06, h * 0.55], c.front + 0.0015));
    put(TRAP, (m) => lathe(m, [[0, 0.07], [0.045, 0.07], [0.05, 0.09], [0.05, h * 0.5], [0, h * 0.5]], { segments: 24, place: moveTo(x, 0, c.front - 0.05) }));
  }
  return c;
}

function ez2(put) {
  put(DARK, (m) => box(m, [-0.4, 0.2], [0, 0.03], [-0.22, 0.22], 0.12));
  put(WHITE, (m) => box(m, [-0.42, 0.2], [0.03, 0.3], [-0.24, 0.24], 0.16));
  put(DARK, (m) => box(m, [-0.38, 0.14], [0.3, 0.33], [-0.2, 0.2], 0.16));
  put("#3a3e42", (m) => box(m, [-0.36, 0.12], [0.33, 0.34], [-0.18, 0.18], 0.15));
  put("#3a3e42", (m) => frontPatch(m, [-0.14, -0.06], [0.24, 0.26], 0.2415));
  tower(put, 0.3, -0.02, { h: 0.52 });
}

function bionic(put) {
  put("#5c6f86", (m) => box(m, [-0.38, 0.18], [0, 0.1], [-0.22, 0.22], 0.15));
  put("#e9eef3", (m) => box(m, [-0.4, 0.2], [0.1, 0.3], [-0.24, 0.24], 0.16));
  put("#1c1e21", (m) => disc(m, -0.1, 0, 0.19, 0.3, 0.302, 40));
  put("#2a2d31", (m) => placed(m, pose({ x: -0.1, y: 0.3, z: -0.2, tiltX: -1.75 }), (mm) => lathe(mm, [[0, 0], [0.2, 0], [0.205, 0.03], [0.17, 0.08], [0, 0.09]], { segments: 40, place: moveTo(0, 0, 0.2) })));
  put("#9aa6b4", (m) => range(0.0, 0.16, 8).forEach((x) => box(m, [x - 0.004, x + 0.004], [0.14, 0.26], [0.235, 0.242], 0.002)));
  tower(put, 0.28, 0.0, { w: 0.13, h: 0.42, trap: false });
}

function ht3i(put) {
  const c = cabinet(put, { w: 0.62, d: 0.7, h: 0.78, body: WHITE, radius: 0.05, plinth: { colour: DARK, h: 0.05 } });
  put(NAVY, (m) => frontPatch(m, [-0.18, 0.29], [0.08, 0.66], c.front + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [-0.15, 0.0], [0.38, 0.6], c.front + 0.002));
  put(WHITE, (m) => box(m, [-0.31, 0.31], [0.66, 0.8], [-0.35, 0.37], 0.06));
  put("#3a8fd6", (m) => frontPatch(m, [0.26, 0.29], [0.24, 0.3], c.front + 0.0025));
}

function mivac(put) {
  const a = cabinet(put, { w: 0.34, d: 0.36, h: 0.18, at: [-0.3, 0], body: WHITE, radius: 0.02 });
  put("#3a3e42", (m) => frontPatch(m, [-0.44, -0.16], [0.03, 0.09], a.front + 0.0015));
  const t = cabinet(put, { w: 0.15, d: 0.24, h: 0.34, at: [-0.02, -0.04], body: WHITE, radius: 0.015 });
  put("#2b3a55", (m) => frontPatch(m, [-0.08, 0.04], [0.04, 0.26], t.front + 0.0015));
  put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => lathe(m, [[0, 0.05], [0.045, 0.05], [0.05, 0.07], [0.05, 0.25], [0, 0.25]], { segments: 24, place: moveTo(-0.02, 0, t.front - 0.04) }));
  cabinet(put, { w: 0.18, d: 0.26, h: 0.2, at: [0.2, -0.04], body: WHITE, radius: 0.02, grilles: [{ x: [-0.07, 0.07], y: [0.04, 0.16], n: 6, colour: "#c9ccd0" }] });
  const k = cabinet(put, { w: 0.14, d: 0.12, h: 0.06, at: [0.22, 0.22], body: "#d9dcdf", radius: 0.012 });
  put("glossBlack", (m) => frontPatch(m, [0.17, 0.25], [0.015, 0.05], k.front + 0.0015));
}

function rocket(put) {
  put(DARK, (m) => disc(m, -0.12, 0, 0.3, 0, 0.04, 56));
  put(WHITE, (m) => lathe(m, [[0, 0.04], [0.31, 0.04], [0.32, 0.08], [0.32, 0.3], [0.3, 0.33], [0, 0.33]], { segments: 56, place: moveTo(-0.12, 0, 0) }));
  put(DARK, (m) => disc(m, -0.12, 0, 0.26, 0.33, 0.35, 48));
  put("#5c6166", (m) =>
    range(0, 5, 6).forEach((i) => {
      const a = (i / 6) * Math.PI * 2;
      box(m, [-0.12 + Math.cos(a) * 0.15 - 0.03, -0.12 + Math.cos(a) * 0.15 + 0.03], [0.35, 0.352], [Math.sin(a) * 0.15 - 0.03, Math.sin(a) * 0.15 + 0.03], 0.02);
    })
  );
  put(DARK, (m) => box(m, [-0.15, -0.09], [0.24, 0.27], [0.3, 0.33], 0.006));
  const c = cabinet(put, { w: 0.2, d: 0.28, h: 0.46, at: [0.28, -0.02], body: WHITE, radius: 0.025 });
  put(TRAP, (m) => lathe(m, [[0, 0.06], [0.06, 0.06], [0.065, 0.08], [0.065, 0.2], [0, 0.2]], { segments: 28, place: moveTo(0.28, 0, c.front - 0.06) }));
  put("glossBlack", (m) => frontPatch(m, [0.2, 0.36], [0.26, 0.36], c.front + 0.0015));
  [[0.22, "#d23a3a"], [0.26, "#2f9d55"], [0.3, "#f2c230"], [0.34, "#3a6fd0"]].forEach(([x, col]) => put(col, (m) => lathe(m, [[0.012, 0], [0.012, 0.004], [0, 0.005]], { segments: 12, place: along([x, 0.23, c.front], [0, 0, 1]) })));
  put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => lathe(m, [[0, c.top], [0.06, c.top], [0.065, c.top + 0.02], [0.065, c.top + 0.12], [0, c.top + 0.12]], { segments: 28, place: moveTo(0.28, 0, -0.04) }));
  put(DARK, (m) => disc(m, 0.28, -0.04, 0.05, c.top + 0.12, c.top + 0.16, 24));
}

const BUILDERS = { bionic, ez2, ht3i, mivac, rocket };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.ez2)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
