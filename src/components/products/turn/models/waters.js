// Waters range, drawn from the product photos: ACQUITY and Arc module
// stacks, Alliance and Alliance iS HPLC systems, and the Xevo mass
// spectrometers. Slate modules with door windows, knobs and grilles; solvent
// bottles on top where the photo shows them. No lettering or logos.

import { cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo } from "./kit";

const SLATE = "#4a5f73";
const DARK = "#2c3640";
const GREY = "#8c949c";
const SILVER = "#c9cdd1";
const BLACK = "#1c1e20";

/** One module in a stack: front door window, optional knobs or grille along the bottom. */
function module(put, x, y, { w = 0.36, d = 0.5, h = 0.2, colour = SLATE, kind = "door" } = {}) {
  put(colour, (m) => box(m, [x - w / 2, x + w / 2], [y, y + h], [-d / 2, d / 2], 0.012));
  put(DARK, (m) => frontPatch(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [y + h - 0.02, y + h - 0.012], d / 2 + 0.001));
  if (kind === "door") {
    put(colour, (m) => box(m, [x - w / 2 + 0.015, x + w / 2 - 0.015], [y + 0.02, y + h - 0.03], [d / 2, d / 2 + 0.012], 0.01));
    put(BLACK, (m) => frontPatch(m, [x + w * 0.05, x + w * 0.35], [y + 0.05, y + h - 0.06], d / 2 + 0.0125));
    put(SILVER, (m) => frontPatch(m, [x - w * 0.05, x + w * 0.05], [y + 0.04, y + h - 0.06], d / 2 + 0.013));
  } else if (kind === "knobs") {
    put(BLACK, (m) => range(x - w * 0.35, x + w * 0.05, 4).forEach((kx) => lathe(m, [[0.018, 0], [0.018, 0.01], [0, 0.012]], { segments: 18, place: along([kx, y + h * 0.55, d / 2], [0, 0, 1]) })));
    put(DARK, (m) => range(y + 0.02, y + h * 0.32, 5).forEach((gy) => box(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [gy, gy + 0.006], [d / 2, d / 2 + 0.004], 0.002)));
  } else {
    put(DARK, (m) => frontPatch(m, [x - w / 2 + 0.03, x + w / 2 - 0.03], [y + 0.03, y + h - 0.04], d / 2 + 0.001));
  }
  return y + h + 0.004;
}

function bottles(put, x, y, n = 2, caps = ["#e23b3b", "#3aa76b"]) {
  range(x - 0.06 * (n - 1), x + 0.06 * (n - 1), n).forEach((bx, i) => {
    put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => lathe(m, [[0, 0], [0.04, 0], [0.04, 0.12], [0.015, 0.16], [0.015, 0.18]], { segments: 22, place: moveTo(bx, y, -0.1) }));
    put(caps[i % caps.length], (m) => disc(m, bx, -0.1, 0.018, y + 0.17, y + 0.2, 16));
  });
}

function acquity(put, { colour = SLATE, bottlesOn = false, arm = false, side = false } = {}) {
  put(BLACK, (m) => box(m, [-0.17, 0.17], [0, 0.015], [-0.24, 0.24], 0.01));
  let y = module(put, 0, 0.015, { colour, kind: "knobs", h: 0.2 });
  y = module(put, 0, y, { colour, kind: "door", h: 0.24 });
  y = module(put, 0, y, { colour, kind: "plain", h: 0.18 });
  if (bottlesOn) bottles(put, 0, y);
  if (arm) {
    put(colour, (m) => box(m, [0.18, 0.5], [0.4, 0.46], [-0.06, 0.06], 0.01));
    put(DARK, (m) => box(m, [0.18, 0.26], [0.0, 0.2], [-0.16, 0.16], 0.012));
  }
  if (side) {
    put(colour, (m) => box(m, [0.19, 0.42], [0.0, 0.58], [-0.24, 0.24], 0.012));
    put(DARK, (m) => range(0.04, 0.5, 12).forEach((gy) => box(m, [0.3, 0.4], [gy, gy + 0.008], [0.24, 0.244], 0.002)));
  }
}

function alliance(put) {
  cabinet(put, { at: [-0.12, 0.04], w: 0.44, d: 0.52, h: 0.42, body: "#6a737b", radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, grilles: [{ x: [-0.2, 0.2], y: [0.02, 0.12], n: 6, colour: "#4a5158" }] });
  put("#3e4a56", (m) => box(m, [-0.34, 0.08], [0.25, 0.43], [0.3, 0.32], 0.01));
  put("glossBlack", (m) => frontPatch(m, [-0.32, -0.18], [0.32, 0.41], 0.3205));
  put(BLACK, (m) => frontPatch(m, [-0.12, 0.04], [0.16, 0.22], 0.3005));
  cabinet(put, { at: [0.22, 0], w: 0.26, d: 0.6, h: 0.62, body: SLATE, radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, grilles: [{ x: [-0.1, 0.1], y: [0.03, 0.18], n: 8, colour: DARK }] });
  put(SLATE, (m) => box(m, [-0.12, 0.35], [0.44, 0.62], [-0.3, -0.04], 0.012));
}

function allianceIs(put) {
  cabinet(put, { at: [-0.08, 0], w: 0.4, d: 0.52, h: 0.5, body: "#3b4652", radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 }, patches: [{ x: [-0.19, 0.19], y: [0.0, 0.16], colour: "#9aa1a8" }] });
  put("glossBlack", (m) => frontPatch(m, [-0.25, -0.1], [0.34, 0.46], 0.2605));
  put(BLACK, (m) => frontPatch(m, [-0.06, 0.08], [0.2, 0.44], 0.2605));
  bottles(put, -0.08, 0.515, 3, ["#e9ebec"]);
  cabinet(put, { at: [0.22, 0.0], w: 0.2, d: 0.52, h: 0.42, body: "#9aa1a8", radius: 0.012, legs: { h: 0.015, colour: BLACK, inset: 0.04 } });
}

function arc(put) {
  acquity(put, { bottlesOn: false });
  cabinet(put, { at: [0.29, 0.02], w: 0.2, d: 0.46, h: 0.62, body: SLATE, radius: 0.012, legs: null, grilles: [{ x: [-0.08, 0.08], y: [0.04, 0.58], n: 14, colour: DARK }] });
  put(SILVER, (m) => box(m, [-0.16, 0.16], [0.635, 0.66], [-0.22, 0.22], 0.004));
}

/** Xevo TQ-S: silver or black hood, front window with a screen, black lower bay with bottles. */
function xevoTqs(put, hood) {
  cabinet(put, { w: 0.6, d: 0.8, h: 0.4, body: BLACK, radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 }, grilles: [{ x: [-0.26, 0.26], y: [0.12, 0.2], n: 4, colour: "#3a3d40" }] });
  put(hood, (m) => box(m, [-0.3, 0.3], [0.42, 0.85], [-0.4, 0.4], 0.03));
  put(hood, (m) => box(m, [-0.18, 0.18], [0.85, 0.9], [-0.3, 0.1], 0.02));
  put("#2a2c2e", (m) => box(m, [-0.22, 0.22], [0.42, 0.7], [0.4, 0.42], 0.02));
  put(SILVER, (m) => frontPatch(m, [-0.17, 0.17], [0.46, 0.66], 0.4205));
  put("glossBlack", (m) => frontPatch(m, [-0.12, 0.12], [0.49, 0.64], 0.421));
  bottles(put, 0.18, 0.02, 2, ["#e9ebec"]);
}

function xevoTqxs(put) {
  cabinet(put, { w: 0.9, d: 0.8, h: 0.42, body: "#4f6a85", radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 }, grilles: [{ x: [-0.4, -0.05], y: [0.05, 0.38], n: 10, colour: "#3a4f63" }, { x: [0.05, 0.4], y: [0.05, 0.38], n: 10, colour: "#3a4f63" }] });
  put(GREY, (m) => box(m, [-0.45, 0.45], [0.44, 0.88], [-0.4, 0.4], 0.02));
  put("#6a737b", (m) => box(m, [-0.42, -0.06], [0.48, 0.8], [0.4, 0.42], 0.01));
  put(SILVER, (m) => box(m, [0.0, 0.3], [0.5, 0.78], [0.4, 0.43], 0.01));
  put("glossBlack", (m) => frontPatch(m, [0.06, 0.24], [0.56, 0.72], 0.4305));
  put(BLACK, (m) => disc(m, 0.2, 0.2, 0.04, 0.88, 1.02, 20));
}

function xevoG3(put) {
  cabinet(put, { at: [0.2, -0.1], w: 0.5, d: 0.7, h: 1.2, body: BLACK, radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 } });
  cabinet(put, { at: [-0.25, 0.08], w: 0.5, d: 0.6, h: 0.5, body: "#2a2c2e", radius: 0.02, legs: { h: 0.02, colour: BLACK, inset: 0.05 }, patches: [{ x: [-0.2, 0.2], y: [0.36, 0.48], colour: "#5a6068" }] });
  put(SILVER, (m) => box(m, [-0.12, 0.06], [0.5, 0.7], [0.0, 0.2], 0.01));
  put("glossBlack", (m) => frontPatch(m, [-0.08, 0.02], [0.56, 0.66], 0.2005));
}

const BUILDERS = {
  premier: (put) => acquity(put, { colour: "#6a737b", bottlesOn: true }),
  hClass: (put) => acquity(put),
  iClass: (put) => acquity(put),
  mClass: (put) => acquity(put, { arm: true }),
  alliance,
  allianceIs,
  arc,
  g3: xevoG3,
  cronos: (put) => xevoTqs(put, SILVER),
  micro: (put) => xevoTqs(put, "#2a2c2e"),
  tqxs: xevoTqxs,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.hClass)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
