// AMETEK Brookfield range, drawn from the product photos: viscometers and
// rheometers on the arched tripod stand, the cone/plate and coaxial heads,
// RSX/RSO rheometers, KU-3 and CAP2000+, Computrac moisture analysers, the
// CTX texture analyser, PFT powder flow tester and PVS rheometer. Screens
// left blank; no lettering or logos. (DV360 is software and its picture is its logo: no model.)

import { cabinet, cable, painter, range, wedge, beaker } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo, rod, TAU } from "./kit";

const WHITE = "#eef0f1";
const BLACK = "#1e2022";
const GREY = "#c4c8cc";
const DARKGREY = "#4a4e53";
const BLUE = "#2f6fb6";
const STEEL = "steel";

/** The arched stand: a C of round section lying on the floor, open at the front, with feet. */
function archStand(put, r = 0.17) {
  const profile = [];
  for (let i = 0; i <= 10; i += 1) {
    const a = (i / 10) * TAU;
    profile.push([r + 0.016 * Math.cos(a), 0.03 + 0.012 * Math.sin(a)]);
  }
  put(BLACK, (m) => lathe(m, profile, { segments: 40, from: Math.PI * 0.92, to: Math.PI * 2.08 }));
  put(BLACK, (m) => [Math.PI * 0.92, Math.PI * 2.08, Math.PI * 1.5].forEach((a) => disc(m, Math.cos(a) * r, Math.sin(a) * r, 0.022, 0, 0.03, 16)));
  put(BLACK, (m) => box(m, [-0.03, 0.03], [0.02, 0.06], [-r - 0.02, -r + 0.04], 0.01));
  put(STEEL, (m) => rod(m, [0, 0.05, -r + 0.01], [0, 0.6, -r + 0.01], 0.008, 12));
  return -r + 0.01;
}

/** A spindle hanging from a head at (y), with a guard leg. */
function spindle(put, y, z, { guard = true, disk = true } = {}) {
  put(STEEL, (m) => rod(m, [0, y, z], [0, y - 0.2, z], 0.003, 8));
  if (disk) put(STEEL, (m) => disc(m, 0, z, 0.025, y - 0.2, y - 0.19, 24));
  if (guard) put(STEEL, (m) => rod(m, [0.03, y - 0.01, z], [0.03, y - 0.22, z], 0.003, 6));
}

/** DV-series head: housing with a front touchscreen, clamped to the stand rod. */
function dvHead(put, rodZ, { colour = WHITE, w = 0.13, h = 0.2, y = 0.36, screen = true, cone = false } = {}) {
  const z0 = rodZ + 0.02;
  put(DARKGREY, (m) => box(m, [-0.025, 0.025], [y + 0.04, y + 0.08], [rodZ - 0.02, z0 + 0.02], 0.008));
  put(colour, (m) => box(m, [-w / 2, w / 2], [y, y + h], [z0, z0 + 0.12], 0.03));
  if (screen) {
    put("#2a2d30", (m) => frontPatch(m, [-w / 2 + 0.012, w / 2 - 0.012], [y + 0.03, y + h - 0.02], z0 + 0.1205));
    put("glossBlack", (m) => frontPatch(m, [-w / 2 + 0.02, w / 2 - 0.02], [y + 0.06, y + h - 0.03], z0 + 0.121));
  }
  put(DARKGREY, (m) => disc(m, 0, z0 + 0.06, 0.02, y - 0.03, y, 18));
  put(BLACK, (m) => lathe(m, [[0, 0], [0.02, 0], [0.02, 0.02], [0, 0.02]], { segments: 18, place: along([-w / 2, y + h * 0.6, z0 + 0.06], [-1, 0, 0]) }));
  if (cone) {
    put(GREY, (m) => disc(m, 0, z0 + 0.06, 0.03, y - 0.14, y - 0.03, 24));
    put(STEEL, (m) => disc(m, 0, z0 + 0.06, 0.028, y - 0.17, y - 0.14, 24));
  } else {
    spindle(put, y - 0.03, z0 + 0.06);
  }
  return z0 + 0.06;
}

function dvViscometer(put, o = {}) {
  const rodZ = archStand(put);
  dvHead(put, rodZ, o);
}

/** Dial reading viscometer: black cylindrical head with a dial on top. */
function dialViscometer(put) {
  const rodZ = archStand(put);
  const z = rodZ + 0.1;
  put(DARKGREY, (m) => box(m, [-0.02, 0.02], [0.4, 0.44], [rodZ - 0.02, z - 0.06], 0.008));
  put(BLACK, (m) => lathe(m, [[0, 0.34], [0.07, 0.34], [0.075, 0.36], [0.075, 0.38], [0.045, 0.39], [0.045, 0.52], [0.04, 0.53], [0, 0.53]], { segments: 36, place: moveTo(0, 0, z) }));
  put(GREY, (m) => disc(m, 0, z, 0.028, 0.3, 0.34, 20));
  spindle(put, 0.3, z);
}

/** KU-3: base plate, column with a bellows, head with display, lever, sample cup. */
function ku3(put) {
  put(BLACK, (m) => box(m, [-0.14, 0.14], [0, 0.03], [-0.16, 0.14], 0.02));
  put(BLACK, (m) => box(m, [-0.03, 0.03], [0.03, 0.42], [-0.14, -0.08], 0.008));
  put("#2a2c2e", (m) => range(0.12, 0.3, 8).forEach((y) => box(m, [-0.04, 0.04], [y, y + 0.012], [-0.1, -0.02], 0.01)));
  put("#3a3e42", (m) => box(m, [-0.075, 0.075], [0.34, 0.56], [-0.13, 0.01], 0.015));
  put("#cfd4c9", (m) => frontPatch(m, [-0.05, 0.05], [0.5, 0.53], 0.0105));
  put(BLUE, (m) => [-0.03, 0, 0.03].forEach((x) => box(m, [x - 0.01, x + 0.01], [0.42, 0.44], [0.01, 0.016], 0.003)));
  put(STEEL, (m) => rod(m, [0.075, 0.5, -0.06], [0.16, 0.6, -0.06], 0.006, 10));
  put(BLACK, (m) => disc(m, 0.16, -0.06, 0.018, 0.59, 0.63, 16));
  put(STEEL, (m) => lathe(m, [[0, 0.03], [0.06, 0.03], [0.06, 0.13], [0.062, 0.135]], { segments: 30, place: moveTo(0, 0, 0.04) }));
}

/** CAP2000+: steel base box, column, head with a keypad, lever. */
function cap2000(put) {
  cabinet(put, { w: 0.3, d: 0.3, h: 0.16, body: "#b9bdc1", radius: 0.012, legs: { h: 0.01, colour: BLACK, inset: 0.04 }, patches: [{ x: [0.05, 0.13], y: [0.04, 0.07], colour: "#c8282e" }] });
  put(STEEL, (m) => disc(m, 0, -0.04, 0.03, 0.17, 0.3, 24));
  put(GREY, (m) => disc(m, 0, -0.04, 0.04, 0.17, 0.2, 24));
  put("#8d9297", (m) => box(m, [-0.1, 0.1], [0.3, 0.56], [-0.12, 0.04], 0.015));
  put("#2a3d2a", (m) => frontPatch(m, [-0.07, 0.07], [0.5, 0.54], 0.0405));
  const keys = [];
  range(-0.06, 0.06, 4).forEach((x) => range(0.34, 0.46, 4).forEach((y) => keys.push([x, y])));
  keys.forEach(([x, y], i) => put(i % 4 === 3 ? "#d9c23a" : "#e8e8e8", (m) => box(m, [x - 0.012, x + 0.012], [y - 0.01, y + 0.01], [0.04, 0.046], 0.003)));
  put(STEEL, (m) => rod(m, [0.1, 0.5, -0.04], [0.16, 0.62, -0.04], 0.006, 10));
  put(BLACK, (m) => disc(m, 0.16, -0.04, 0.016, 0.61, 0.65, 16));
}

/** Computrac moisture analysers: a housing with a lid, display and keypad on a sloping front. */
function computrac(put, kind) {
  if (kind === "vapor") {
    wedge(put, { w: 0.42, d: 0.34, back: 0.2, front: 0.07, crease: 0.35, colour: "#1f2a3a", radius: 0.04, screen: 0.05, screenZ: [0.0, 0.13], foot: BLACK });
    put(BLUE, (m) => box(m, [-0.21, 0.21], [0.006, 0.03], [-0.17, 0.17], 0.04));
    put("#3e8fd0", (m) => box(m, [0.2, 0.34], [0.06, 0.12], [-0.06, 0.06], 0.015));
    return;
  }
  const colour = kind === "max5000" ? "#d9d4e3" : "#d6d3cc";
  const body = wedge(put, { w: 0.4, d: 0.42, back: 0.17, front: 0.06, crease: 0.45, colour, radius: 0.04, screen: false, foot: "#3a3c3e" });
  put(colour, (m) => box(m, [-0.18, 0.18], [0.17, 0.21], [-0.21, -0.02], 0.04));
  put("#3a3c3e", (m) => box(m, [-0.06, 0.06], [0.17, 0.19], [-0.025, -0.005], 0.008));
  put("glossBlack", (m) => body.patch(m, [-0.17, -0.02], [0.03, 0.17], 0.009));
  const keys = [];
  range(0.03, 0.15, 4).forEach((x) => range(0.05, 0.17, 4).forEach((z) => keys.push([x, z])));
  put("#2f3d6e", (m) => keys.forEach(([x, z]) => lathe(m, [[0.011, 0], [0.011, 0.006], [0, 0.007]], { segments: 12, place: body.onPanel(x, z, 0.006) })));
}

/** CTX texture analyser: tall column on a small base, display at the top, probe arm. */
function ctx(put) {
  put(BLACK, (m) => box(m, [-0.13, 0.13], [0, 0.05], [-0.14, 0.14], 0.015));
  put(GREY, (m) => box(m, [-0.08, 0.08], [0.05, 0.62], [-0.14, -0.04], 0.02));
  put(BLACK, (m) => box(m, [-0.085, -0.04], [0.05, 0.64], [-0.145, -0.035], 0.02));
  put(BLACK, (m) => box(m, [-0.08, 0.06], [0.6, 0.7], [-0.12, 0.0], 0.02));
  put("glossBlack", (m) => frontPatch(m, [-0.06, 0.04], [0.61, 0.69], 0.0005));
  put(BLACK, (m) => box(m, [-0.03, 0.03], [0.36, 0.42], [-0.04, 0.06], 0.008));
  put(STEEL, (m) => rod(m, [0, 0.36, 0.04], [0, 0.22, 0.04], 0.006, 10));
  put(STEEL, (m) => box(m, [-0.06, 0.06], [0.05, 0.065], [-0.02, 0.1], 0.008));
}

/** PFT powder flow tester: big white housing over a sample annulus, blue control strip. */
function pft(put) {
  cabinet(put, { w: 0.42, d: 0.42, h: 0.12, body: WHITE, radius: 0.04, legs: { h: 0.015, colour: BLACK, inset: 0.04 } });
  put(WHITE, (m) => box(m, [-0.21, 0.21], [0.37, 0.6], [-0.21, 0.19], 0.05));
  put(WHITE, (m) => [-0.2, 0.15].forEach((x) => box(m, [x, x + 0.05], [0.135, 0.37], [-0.21, 0.15], 0.02)));
  put(GREY, (m) => box(m, [-0.15, 0.15], [0.135, 0.37], [-0.21, -0.17], 0.01));
  put("#3a7fc4", (m) => frontPatch(m, [0.135, 0.15], [0.14, 0.37], 0.1505));
  put("#3a7fc4", (m) => frontPatch(m, [0.12, 0.17], [0.42, 0.56], 0.1905));
  put("#e8e8e8", (m) => [0.44, 0.48, 0.52].forEach((y) => lathe(m, [[0.01, 0], [0.01, 0.004], [0, 0.005]], { segments: 14, place: along([0.145, y, 0.191], [0, 0, 1]) })));
  put("#d9c49a", (m) => lathe(m, [[0.06, 0.135], [0.11, 0.135], [0.11, 0.15], [0.06, 0.15]], { segments: 40, place: moveTo(0, 0, -0.02) }));
  put(STEEL, (m) => disc(m, 0, -0.02, 0.09, 0.3, 0.32, 36));
  put(STEEL, (m) => disc(m, 0, -0.02, 0.02, 0.32, 0.37, 16));
  put("#d33a3a", (m) => disc(m, 0.15, 0.15, 0.02, 0.135, 0.15, 18));
}

/** PVS rheometer: dark finned base, column with the pressure cell head. */
function pvs(put) {
  cabinet(put, { at: [0.06, 0.02], w: 0.34, d: 0.3, h: 0.22, body: "#5c6066", radius: 0.01, legs: { h: 0.01, colour: BLACK, inset: 0.04 } });
  put("#4a4e53", (m) => range(-0.12, 0.12, 9).forEach((z) => box(m, [0.23, 0.25], [0.04, 0.2], [z + 0.02 - 0.004, z + 0.02 + 0.004], 0.001)));
  put(BLACK, (m) => box(m, [-0.12, -0.06], [0.0, 0.62], [-0.14, -0.08], 0.01));
  put("#3a3d40", (m) => box(m, [-0.2, 0.02], [0.5, 0.64], [-0.14, -0.02], 0.012));
  put("#f2c230", (m) => frontPatch(m, [-0.12, -0.04], [0.58, 0.62], -0.0195));
  put(STEEL, (m) => lathe(m, [[0.035, 0], [0.035, 0.012], [0.03, 0.014]], { segments: 28, place: along([-0.16, 0.55, -0.02], [0, 0, 1]) }));
  put("#f6f6f4", (m) => lathe(m, [[0.03, 0.012], [0, 0.012]], { segments: 28, place: along([-0.16, 0.55, -0.02], [0, 0, 1]) }));
  put(STEEL, (m) => disc(m, -0.1, 0.0, 0.035, 0.26, 0.5, 28));
  put(STEEL, (m) => rod(m, [-0.06, 0.45, 0.0], [0.04, 0.45, 0.04], 0.01, 10));
}

/** RSX / RSO: white head housing with a screen, on a base or a column with bellows. */
function rsx(put, kind) {
  if (kind === "rso") {
    cabinet(put, { w: 0.34, d: 0.36, h: 0.18, body: WHITE, radius: 0.03, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, panels: [{ x: [-0.06, 0.06], y: [0.03, 0.15], colour: "#2a3a5a", t: 0.006 }], patches: [{ x: [-0.17, 0.17], y: [0.0, 0.01], colour: "#7fb0e0" }] });
    put(WHITE, (m) => box(m, [-0.09, 0.09], [0.195, 0.58], [-0.16, -0.02], 0.03));
    put(WHITE, (m) => box(m, [-0.1, 0.1], [0.4, 0.62], [-0.16, 0.05], 0.04));
    put("glossBlack", (m) => frontPatch(m, [-0.07, 0.07], [0.46, 0.6], 0.0505));
    put(STEEL, (m) => disc(m, 0, -0.02, 0.05, 0.195, 0.205, 30));
    put(STEEL, (m) => disc(m, 0, -0.02, 0.01, 0.3, 0.4, 12));
    return;
  }
  const base = kind === "cone";
  if (base) cabinet(put, { w: 0.38, d: 0.38, h: 0.1, body: WHITE, radius: 0.04, legs: { h: 0.015, colour: BLACK, inset: 0.04 } });
  else {
    put(WHITE, (m) => [-0.08, 0.08].forEach((x) => box(m, [x - 0.03, x + 0.03], [0, 0.03], [-0.18, 0.18], 0.012)));
    put(WHITE, (m) => [-0.08, 0.08].forEach((x) => box(m, [x - 0.02, x + 0.02], [0.03, 0.42], [-0.12, -0.08], 0.01)));
  }
  const yb = base ? 0.115 : 0.42;
  if (base) put(WHITE, (m) => [-0.12, 0.12].forEach((x) => disc(m, x, -0.1, 0.02, yb, 0.42, 18)));
  if (!base) put(BLACK, (m) => [-0.08, 0.08].forEach((x) => range(0.2, 0.38, 7).forEach((y) => disc(m, x, -0.1, 0.03, y, y + 0.014, 18))));
  put(WHITE, (m) => box(m, [-0.15, 0.15], [0.4, 0.46], [-0.16, 0.0], 0.02));
  put(WHITE, (m) => box(m, [-0.1, 0.1], [0.46, 0.7], [-0.16, 0.02], 0.04));
  put("glossBlack", (m) => frontPatch(m, [-0.07, 0.07], [0.52, 0.68], 0.0205));
  if (base) {
    put(STEEL, (m) => disc(m, 0, -0.04, 0.06, 0.115, 0.125, 30));
    put(STEEL, (m) => disc(m, 0, -0.04, 0.05, 0.3, 0.32, 30));
    put(STEEL, (m) => disc(m, 0, -0.04, 0.012, 0.32, 0.4, 12));
  } else if (kind === "sst") {
    put(BLACK, (m) => disc(m, 0, 0.02, 0.14, 0.16, 0.175, 40));
    put(BLACK, (m) => [0, 1, 2].forEach((i) => rod(m, [Math.cos((i / 3) * TAU) * 0.12, 0.0, 0.02 + Math.sin((i / 3) * TAU) * 0.12], [Math.cos((i / 3) * TAU) * 0.12, 0.16, 0.02 + Math.sin((i / 3) * TAU) * 0.12], 0.008, 8)));
    beaker(put, 0, 0.175, 0.02, 0.05, 0.1, "#38c14a", 0.7);
    put(STEEL, (m) => rod(m, [0, 0.4, -0.02], [0, 0.22, 0.02], 0.006, 10));
  } else {
    put(BLACK, (m) => box(m, [-0.04, 0.04], [0.28, 0.4], [-0.06, 0.0], 0.01));
    put(STEEL, (m) => disc(m, 0, -0.03, 0.025, 0.16, 0.28, 20));
    cable(put, BLACK, [[-0.04, 0.34, -0.03], [-0.12, 0.3, 0.0], [-0.22, 0.2, 0.06], [-0.28, 0.12, 0.1]], 0.006);
    cable(put, BLACK, [[-0.04, 0.3, -0.03], [-0.14, 0.25, 0.04], [-0.24, 0.14, 0.12]], 0.006);
  }
}

const BUILDERS = {
  cap2000,
  max4000: (put) => computrac(put, "max4000"),
  max5000: (put) => computrac(put, "max5000"),
  vaporPro: (put) => computrac(put, "vapor"),
  ctx,
  dial: dialViscometer,
  dv2plus: (put) => dvViscometer(put, { colour: "#e9ebec", w: 0.12, h: 0.2 }),
  dvnextCone: (put) => dvViscometer(put, { colour: "#e7eaec", w: 0.15, h: 0.22, cone: true }),
  dvnext: (put) => dvViscometer(put, { colour: "#e7eaec", w: 0.15, h: 0.22 }),
  dvplus: (put) => dvViscometer(put, { colour: "#f4f5f5", w: 0.14, h: 0.22 }),
  ku3,
  pft,
  pvs,
  rso: (put) => rsx(put, "rso"),
  rsxCoaxial: (put) => rsx(put, "coaxial"),
  rsxCone: (put) => rsx(put, "cone"),
  rsxSst: (put) => rsx(put, "sst"),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.dvnext)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
