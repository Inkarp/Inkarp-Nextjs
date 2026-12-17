// JeioTech Lab Companion range, drawn from the product photos: ovens, storage
// and safety cabinets, chambers, incubated shakers, shakers, baths and
// circulators, desiccators and the autoclave. White bodies with the range's
// teal; doors drawn closed; displays left blank; no lettering or logos.

import { bath, cabinet, mat, painter, range, relief, shakerBase, topPatch } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, rod, TAU, torus } from "./kit";

const TEAL = "#159a9c";
const WHITE = "#eef0f0";
const GREY = "#c9cdd1";
const DARK = "#2a2e32";
const NAVY = "#27324c";
const YELLOW = "#efc12a";
const CLEAR = { ...MATERIALS.glass, alpha: 0.2 };

// ---- Ovens ---------------------------------------------------------------

// A fan behind an oven window.
function fan(put, { x, y, z }) {
  const cx = (x[0] + x[1]) / 2;
  const cy = (y[0] + y[1]) / 2;
  const r = Math.min(x[1] - x[0], y[1] - y[0]) * 0.32;
  put("#5d656c", (m) => lathe(m, [[r, 0], [r, 0.003], [r * 0.2, 0.005], [0, 0.005]], { segments: 30, place: along([cx, cy, z], [0, 0, 1]) }));
}

/** Benchtop oven: door over most of the front, teal display and handle on the right. */
function benchOven(put, { window = "large" } = {}) {
  const win = window === "large" ? { x: [-0.21, 0.1], y: [0.2, 0.52], shelves: 1, items: [fan] } : window === "small" ? { x: [-0.17, 0.08], y: [0.22, 0.5], shelves: 1 } : null;
  cabinet(put, {
    w: 0.62,
    d: 0.58,
    h: 0.7,
    body: WHITE,
    legs: { h: 0.03, colour: TEAL },
    doors: [{ x: [-0.29, 0.2], y: [0.04, 0.64], colour: WHITE, window: win, handle: { type: "tab", x: 0.2, y: 0.38, colour: TEAL, len: 0.12 } }],
    patches: window === "large" ? [{ x: [-0.21, 0.1], y: [0.08, 0.15], colour: "#30353a", z: 0.02 }] : [],
    panels: [{ x: [0.22, 0.29], y: [0.54, 0.66], colour: TEAL, screen: { x: [0.23, 0.28], y: [0.58, 0.64] } }],
  });
}

/** Large floor oven: tall door with a small window, display at the top, lever handle. */
function floorOven(put) {
  cabinet(put, {
    w: 0.7,
    d: 0.72,
    h: 1.3,
    body: WHITE,
    legs: { h: 0.04, colour: DARK },
    doors: [{ x: [-0.33, 0.33], y: [0.05, 1.12], colour: WHITE, window: { x: [-0.1, 0.04], y: [0.48, 0.76], shelves: 1 }, handle: { type: "lever", x: 0.22, y: 0.62, colour: DARK, len: 0.09 } }],
    panels: [{ x: [-0.14, 0.14], y: [1.16, 1.25], colour: "#dfe3e6", t: 0.012, screen: { x: [-0.1, 0.06], y: [1.18, 1.23] }, keys: [[0.1, 1.205, 0.01, TEAL]] }],
  });
}

/** Vacuum oven: gauge and valve knobs top left, teal display top right, louvre, glass door. */
function vacuumOven(put) {
  cabinet(put, {
    w: 0.62,
    d: 0.56,
    h: 0.64,
    body: WHITE,
    legs: { h: 0.03, colour: DARK },
    doors: [{ x: [-0.29, 0.27], y: [0.04, 0.44], colour: WHITE, window: { x: [-0.2, 0.18], y: [0.1, 0.38], shelves: 2, interior: "#3b4248" }, handle: { type: "bar", x: 0.24, y: 0.24, len: 0.12, colour: GREY } }],
    panels: [{ x: [0.1, 0.28], y: [0.5, 0.61], colour: TEAL, screen: { x: [0.12, 0.24], y: [0.515, 0.595] } }],
    grilles: [{ x: [-0.16, 0.08], y: [0.46, 0.49], n: 3, colour: "#8d949a" }],
    gauges: [[-0.22, 0.545, 0.045]],
  });
  put(DARK, (m) => lathe(m, [[0.022, 0], [0.022, 0.026], [0, 0.03]], { segments: 18, place: along([-0.09, 0.59, 0.28], [0, 0, 1]) }));
  put(DARK, (m) => lathe(m, [[0.018, 0], [0.018, 0.022], [0, 0.026]], { segments: 18, place: along([-0.02, 0.53, 0.28], [0, 0, 1]) }));
}

// ---- Storage and safety cabinets ----------------------------------------

function acidCabinets(put) {
  cabinet(put, {
    at: [-0.3, 0],
    w: 0.78,
    d: 0.5,
    h: 1.55,
    body: WHITE,
    plinth: { h: 0.05, colour: TEAL },
    doors: [
      { x: [-0.38, -0.005], y: [0.07, 1.5], colour: WHITE, handle: { type: "bar", x: -0.04, y: 0.8, len: 0.22, colour: DARK } },
      { x: [0.005, 0.38], y: [0.07, 1.5], colour: WHITE, handle: { type: "bar", x: 0.04, y: 0.8, len: 0.22, colour: DARK } },
    ],
  });
  cabinet(put, {
    at: [0.34, 0],
    w: 0.42,
    d: 0.5,
    h: 1.55,
    body: WHITE,
    plinth: { h: 0.05, colour: TEAL },
    doors: [
      { x: [-0.19, 0.19], y: [0.78, 1.5], colour: TEAL, handle: { type: "bar", x: 0.15, y: 1.14, len: 0.16, colour: DARK } },
      { x: [-0.19, 0.19], y: [0.07, 0.75], colour: TEAL, handle: { type: "bar", x: 0.15, y: 0.42, len: 0.16, colour: DARK } },
    ],
    blocks: [{ x: [-0.12, 0.12], y: [1.55, 1.73], z: [-0.18, 0.12], colour: WHITE }],
  });
}

function fireCabinet(put, at, w, h, double) {
  const doors = double
    ? [
        { x: [-w / 2 + 0.03, -0.035], y: [0.08, h - 0.06], colour: YELLOW },
        { x: [0.035, w / 2 - 0.03], y: [0.08, h - 0.06], colour: YELLOW },
      ]
    : [{ x: [-w / 2 + 0.03, w / 2 - 0.03], y: [0.08, h - 0.06], colour: YELLOW }];
  cabinet(put, {
    at,
    w,
    d: 0.55,
    h,
    body: "#d3d6d9",
    plinth: { h: 0.06, colour: "#b9bdc1" },
    doors,
    patches: [double ? { x: [-0.035, 0.035], y: [0.08, h - 0.06], colour: "#1e2022" } : { x: [w / 2 - 0.12, w / 2 - 0.06], y: [0.3, h - 0.3], colour: "#1e2022", z: 0.02 }],
    blocks: [{ x: [-0.15, 0.15], y: [h, h + 0.16], z: [-0.2, 0.08], colour: "#d3d6d9" }],
  });
}

function cylinders(put, { x, y, z }) {
  const cx = (x[0] + x[1]) / 2;
  const h = y[1] - y[0];
  [-0.1, 0.1].forEach((dx) => {
    relief(put, "#5c6670", [[0, 0], [0.085, 0], [0.09, 0.02], [0.09, h - 0.3], [0.06, h - 0.18], [0.025, h - 0.15], [0.025, h - 0.08], [0, h - 0.08]], cx + dx, y[0], z, 0.009, 24);
  });
  put("#1f2326", (m) => box(m, [x[0] + 0.02, x[1] - 0.02], [y[0] + 0.7, y[0] + 0.715], [z, z + 0.011], 0.003));
}

function gasCabinet(put) {
  cabinet(put, {
    w: 0.7,
    d: 0.5,
    h: 1.9,
    body: YELLOW,
    plinth: { h: 0.05, colour: "#d8a91c" },
    doors: [{ x: [-0.33, 0.33], y: [0.08, 1.85], colour: YELLOW, window: { x: [-0.26, 0.26], y: [0.16, 1.62], interior: "#d9b23a", items: [cylinders] }, handle: { type: "bar", x: 0.29, y: 0.95, len: 0.26, colour: DARK } }],
    grilles: [{ x: [-0.22, 0.22], y: [1.68, 1.82], n: 4, colour: "#c69a18" }],
  });
}

// Bottles standing on each shelf seen through a cabinet door.
const shelfBottles = (rows) => (put, { x, y, z }) => {
  const bottle = [[0, 0], [0.028, 0], [0.028, 0.06], [0.012, 0.075], [0.012, 0.09], [0, 0.09]];
  range(y[0], y[1], rows + 2)
    .slice(0, -1)
    .forEach((sy, row) => range(x[0] + 0.05, x[1] - 0.05, 4).forEach((bx, i) => relief(put, (row + i) % 3 ? "#5a3a22" : "#e9edf0", bottle, bx, sy + 0.012, z, 0.006, 14)));
};

function glassCabinet(put, { w, h, d, rows = 4, castors = false, display = false, top = [], plinth = null, double = true, body = WHITE, bottles = false }) {
  const half = w / 2 - 0.03;
  const pane = (x) => ({ x, y: [0.14, h - 0.14], shelves: rows, interior: "#cdd4d9", items: bottles ? [shelfBottles(rows)] : [] });
  const doors = double
    ? [
        { x: [-half, -0.006], y: [0.08, h - 0.08], colour: body, window: pane([-half + 0.04, -0.05]), handle: { type: "bar", x: -0.03, y: h * 0.55, len: 0.18, colour: GREY } },
        { x: [0.006, half], y: [0.08, h - 0.08], colour: body, window: pane([0.05, half - 0.04]), handle: { type: "bar", x: 0.03, y: h * 0.55, len: 0.18, colour: GREY } },
      ]
    : [{ x: [-half, half - 0.04], y: [0.08, h - 0.12], colour: body, window: { ...pane([-half + 0.04, half - 0.1]), y: [0.14, h - 0.18] }, handle: { type: "tab", x: half - 0.07, y: h * 0.55, colour: TEAL, len: 0.14 } }];
  cabinet(put, {
    w,
    d,
    h,
    body,
    legs: castors ? { h: 0.06, type: "castors", colour: DARK } : { h: 0.025, colour: DARK },
    plinth,
    doors,
    patches: display ? [{ x: [-0.12, 0.12], y: [h - 0.075, h - 0.03], colour: DARK }] : [],
    blocks: top,
  });
}

// Dry cabinet: four glass doors in two tiers, teal tabs, on castors.
function dryCabinet(put) {
  const doors = [];
  [
    [0.06, 0.52],
    [0.56, 1.04],
  ].forEach((yy) =>
    [
      [-0.42, -0.006],
      [0.006, 0.42],
    ].forEach((xx, side) => doors.push({ x: xx, y: yy, colour: WHITE, window: { x: [xx[0] + 0.05, xx[1] - 0.05], y: [yy[0] + 0.05, yy[1] - 0.05], shelves: 1, interior: "#e3e6e8" }, handle: { type: "tab", x: side ? 0.04 : -0.04, y: (yy[0] + yy[1]) / 2, colour: TEAL, len: 0.12 } }))
  );
  cabinet(put, { w: 0.86, d: 0.55, h: 1.08, body: WHITE, legs: { h: 0.07, type: "castors", colour: DARK }, doors, panels: [{ x: [0.24, 0.36], y: [0.525, 0.555], colour: "#dfe3e6", t: 0.01, screen: { x: [0.25, 0.3], y: [0.53, 0.55] } }] });
}

// ---- Chambers and incubators --------------------------------------------

function stabilityChamber(put, at, w, h) {
  cabinet(put, {
    at,
    w,
    d: 0.8,
    h,
    body: "#c3cad1",
    legs: { h: 0.04, colour: DARK },
    patches: [
      { x: [-w / 2 + 0.02, w / 2 - 0.02], y: [0.02, h * 0.26], colour: "#aeb7c0" },
      { x: [-w / 2 + 0.005, w / 2 - 0.005], y: [h - 0.06, h - 0.02], colour: NAVY },
    ],
    grilles: [{ x: [-w / 2 + 0.08, w * 0.1], y: [0.05, h * 0.22], n: 7, colour: "#8f99a3" }],
    doors: [{ x: [-w / 2 + 0.04, w * 0.18], y: [h * 0.3, h - 0.1], colour: "#d6dce1", window: { x: [-w * 0.2, -w * 0.02], y: [h * 0.5, h * 0.75] }, handle: { type: "bar", x: w * 0.15, y: h * 0.62, len: 0.16, colour: DARK } }],
    panels: [{ x: [w * 0.24, w / 2 - 0.05], y: [h * 0.45, h - 0.14], colour: "#e8ecef", t: 0.01, screen: { x: [w * 0.26, w / 2 - 0.07], y: [h * 0.72, h - 0.17] }, keys: [[w * 0.33, h * 0.56, 0.012, "#3a7be0"]] }],
  });
}

/** TH3-E: floor chamber, small window door, lower grille, two displays on top. */
function chamberBasic(put) {
  cabinet(put, {
    w: 0.56,
    d: 0.62,
    h: 1.22,
    body: WHITE,
    legs: { h: 0.05, type: "castors", colour: DARK },
    grilles: [{ x: [-0.2, 0.2], y: [0.08, 0.4], n: 9, colour: "#4c5660" }],
    doors: [{ x: [-0.26, 0.17], y: [0.46, 1.08], colour: WHITE, window: { x: [-0.12, 0.04], y: [0.62, 0.98] }, handle: { type: "bar", x: 0.14, y: 0.78, len: 0.14, colour: NAVY } }],
    panels: [
      { x: [-0.16, 0.0], y: [1.12, 1.19], colour: NAVY, screen: { x: [-0.15, -0.01], y: [1.125, 1.185] } },
      { x: [0.04, 0.2], y: [1.12, 1.19], colour: NAVY, screen: { x: [0.05, 0.19], y: [1.125, 1.185] } },
    ],
  });
}

/** Tabletop T&H chamber: white body, navy door with a window, display at the side. */
function chamberTable(put) {
  cabinet(put, {
    w: 0.6,
    d: 0.6,
    h: 0.7,
    body: WHITE,
    legs: { h: 0.03, colour: DARK },
    doors: [{ x: [-0.28, 0.16], y: [0.1, 0.64], colour: NAVY, window: { x: [-0.2, 0.08], y: [0.2, 0.54], interior: "#c8d8ea" }, handle: { type: "bar", x: -0.25, y: 0.38, len: 0.12, colour: GREY } }],
    panels: [{ x: [0.19, 0.28], y: [0.5, 0.62], colour: "#e2e6e9", t: 0.01, screen: { x: [0.2, 0.27], y: [0.53, 0.6] } }],
    grilles: [{ x: [0.19, 0.28], y: [0.12, 0.3], n: 5, colour: "#9aa3aa" }],
  });
}

/** Low-temperature T&H chamber: grey, window door, dark control column, lower grille. */
function chamberLowT(put) {
  cabinet(put, {
    w: 0.72,
    d: 0.82,
    h: 1.45,
    body: "#b9c1c9",
    legs: { h: 0.04, colour: DARK },
    patches: [{ x: [-0.34, 0.34], y: [0.02, 0.5], colour: "#a3adb7" }],
    grilles: [{ x: [-0.3, -0.02], y: [0.08, 0.44], n: 9, colour: "#4c5660" }],
    doors: [{ x: [-0.34, 0.13], y: [0.55, 1.4], colour: "#d4dae0", window: { x: [-0.22, -0.06], y: [0.85, 1.2] }, handle: { type: "bar", x: 0.1, y: 1.0, len: 0.2, colour: DARK } }],
    panels: [{ x: [0.16, 0.33], y: [0.8, 1.36], colour: "#2d3238", t: 0.01, screen: { x: [0.18, 0.31], y: [1.16, 1.3] }, keys: [[0.24, 0.95, 0.012, "#cf3b3b"]] }],
  });
}

function plantChamber(put) {
  glassCabinet(put, {
    w: 0.92,
    d: 0.72,
    h: 1.9,
    rows: 3,
    castors: true,
    plinth: { h: 0.28, colour: TEAL },
    top: [
      { x: [-0.46, 0.46], y: [1.82, 1.9], z: [-0.36, 0.36], colour: TEAL },
      { x: [-0.3, 0.3], y: [1.9, 1.99], z: [-0.25, 0.2], colour: "steel" },
    ],
  });
}

function floorIncubatedShaker(put) {
  const c = cabinet(put, {
    w: 1.0,
    d: 0.82,
    h: 0.86,
    body: WHITE,
    legs: { h: 0.07, type: "castors", colour: DARK },
    plinth: { h: 0.36, colour: TEAL },
    grilles: [{ x: [-0.36, 0.0], y: [0.06, 0.3], n: 8, colour: "#0f7b7d" }],
    panels: [{ x: [0.2, 0.42], y: [0.52, 0.66], colour: WHITE, t: 0.015, screen: { x: [0.22, 0.4], y: [0.56, 0.63] } }],
    patches: [{ x: [-0.48, 0.48], y: [0.7, 0.715], colour: GREY }],
  });
  put(DARK, (m) => topPatch(m, [-0.24, 0.18], [-0.2, 0.12], c.top + 0.001));
  put("glass", (m) => topPatch(m, [-0.24, 0.18], [-0.2, 0.12], c.top + 0.004));
}

function flasksInside(put, { x, y, z }) {
  const flask = [[0, 0], [0.045, 0], [0.045, 0.01], [0.014, 0.08], [0.014, 0.1], [0, 0.1]];
  range(x[0] + 0.08, x[1] - 0.08, 4).forEach((fx, i) => relief(put, ["#f2c230", "#3aa7d8", "#e23b4a", "#3aa7d8"][i], flask, fx, y[0] + 0.01, z, 0.008));
}

function stackableShaker(put) {
  cabinet(put, {
    w: 0.76,
    d: 0.74,
    h: 0.82,
    body: WHITE,
    legs: { h: 0.03, colour: DARK },
    doors: [{ x: [-0.36, 0.36], y: [0.06, 0.66], colour: WHITE, window: { x: [-0.3, 0.3], y: [0.12, 0.6], shelves: 1, interior: "#3a4650", items: [flasksInside] } }],
    panels: [{ x: [-0.36, 0.36], y: [0.7, 0.79], colour: "#e3e7ea", t: 0.01, screen: { x: [-0.3, -0.12], y: [0.715, 0.775] } }],
  });
}

/** Three shaker tiers stacked, each with a window door and a dark control column. */
function multiStack(add) {
  let y = 0;
  for (let tier = 0; tier < 3; tier += 1) {
    const shift = y;
    const lifted = (mesh, material) => {
      for (let k = 1; k < mesh.positions.length; k += 3) mesh.positions[k] += shift;
      add(mesh, material);
    };
    const c = cabinet(painter(lifted), {
      w: 0.76,
      d: 0.74,
      h: 0.36,
      body: WHITE,
      legs: tier === 0 ? { h: 0.06, type: "castors", colour: DARK } : null,
      doors: [{ x: [-0.36, 0.2], y: [0.04, 0.32], colour: WHITE, window: { x: [-0.32, 0.16], y: [0.08, 0.27], interior: "#2b3a44" } }],
      panels: [{ x: [0.22, 0.36], y: [0.03, 0.33], colour: "#15181b", t: 0.012, screen: { x: [0.24, 0.34], y: [0.2, 0.3] } }],
    });
    y += c.top + 0.005;
  }
}

function tabletopIncubatedShaker(put) {
  const base = shakerBase(put, { w: 0.62, d: 0.6, h: 0.16, frontH: 0.1, colour: TEAL, panel: DARK, screen: { x: [-0.05, 0.12], z: [0.17, 0.27] }, platform: { w: 0.5, d: 0.4, colour: GREY, load: "clamps", cols: 3, rows: 2 } });
  put(CLEAR, (m) => box(m, [-0.29, 0.29], [base.top - 0.02, base.top + 0.4], [-0.29, 0.16], 0.02));
  put(GREY, (m) => box(m, [0.2, 0.3], [0.16, 0.62], [-0.3, 0.14], 0.02));
}

// ---- Shakers --------------------------------------------------------------

const SHAKERS = {
  compact: { w: 0.42, d: 0.42, h: 0.13, frontH: 0.08, colour: "#2b2e31", panel: "#1b1d1f", screen: { x: [-0.15, -0.02], z: [0.14, 0.19] }, knobs: [[0.12, 0.165, 0.035, TEAL]], keys: [[0.03, 0.17, 0.01, "#cf3b3b"]], platform: { w: 0.38, d: 0.3, colour: TEAL, load: "clamps", loadColour: TEAL, cols: 3, rows: 2 } },
  dual: { w: 0.7, d: 0.56, h: 0.12, frontH: 0.07, colour: WHITE, band: TEAL, bandH: 0.04, panel: DARK, screen: { x: [-0.24, 0.05], z: [0.2, 0.25] }, knobs: [[0.2, 0.23, 0.035, "#2f3a46"]], platform: { w: 0.62, d: 0.44, colour: GREY, load: "clamps", cols: 3, rows: 2 } },
  general: { w: 0.72, d: 0.58, h: 0.12, frontH: 0.07, colour: TEAL, panel: DARK, screen: { x: [-0.22, 0.04], z: [0.21, 0.26] }, knobs: [[0.2, 0.235, 0.032, "#e9ecef"]], platform: { w: 0.64, d: 0.46, colour: GREY, load: "clamps", cols: 3, rows: 2, flask: false } },
  program: { w: 0.82, d: 0.66, h: 0.12, frontH: 0.07, colour: TEAL, panel: DARK, screen: { x: [-0.24, 0.06], z: [0.25, 0.3] }, knobs: [[0.24, 0.27, 0.03, "#e9ecef"]], platform: { w: 0.76, d: 0.54, colour: GREY, load: "clamps", cols: 5, rows: 4, flask: false } },
  heating: { w: 0.46, d: 0.44, h: 0.14, frontH: 0.08, colour: TEAL, panel: DARK, screen: { x: [-0.17, -0.04], z: [0.15, 0.2] }, knobs: [[0.12, 0.18, 0.035, "#2f3a46"]], keys: [[0.0, 0.18, 0.01], [0.04, 0.18, 0.01]], platform: { w: 0.3, d: 0.24, colour: "#3d3936", gap: 0, load: "block", loadColour: "#3d3936", cols: 6, rows: 4, h: 0.07 } },
  microplate: { w: 0.48, d: 0.44, h: 0.12, frontH: 0.07, colour: "#202326", band: TEAL, bandH: 0.03, panel: "#16181a", screen: { x: [-0.18, -0.06], z: [0.16, 0.2] }, knobs: [[0.13, 0.18, 0.035, TEAL]], platform: { w: 0.44, d: 0.32, colour: TEAL, load: "plates", cols: 2, rows: 2 } },
  rocking: { w: 0.46, d: 0.42, h: 0.12, frontH: 0.07, colour: TEAL, panel: "#16181a", screen: { x: [-0.16, -0.05], z: [0.15, 0.19] }, knobs: [[0.13, 0.17, 0.035, TEAL]], platform: { w: 0.44, d: 0.36, colour: "#e8ecef", load: "tray", gap: 0.04 } },
};

/** Funnel shaker: a central drive housing with a panel, a funnel frame on each side. */
function funnelShaker(put) {
  put(GREY, (m) => box(m, [-0.6, 0.6], [0, 0.025], [-0.2, 0.2], 0.03));
  cabinet(put, {
    w: 0.5,
    d: 0.36,
    h: 0.42,
    body: WHITE,
    legs: { h: 0.025, colour: GREY },
    panels: [{ x: [-0.14, 0.14], y: [0.2, 0.36], colour: "#1c4a63", screen: { x: [-0.1, 0.04], y: [0.24, 0.32] }, knobs: [[0.09, 0.28, 0.025, "#d8dadc"]] }],
  });
  [-1, 1].forEach((side) => {
    const x = side * 0.38;
    put("steel", (m) => {
      box(m, [x - 0.13, x + 0.13], [0.025, 0.045], [-0.16, 0.16], 0.01);
      [-0.13, 0.13].forEach((zz) => rod(m, [x - side * 0.1, 0.045, zz], [x - side * 0.1, 0.72, zz], 0.012, 10));
      [-0.13, 0.13].forEach((zz) => rod(m, [x + side * 0.1, 0.045, zz], [x + side * 0.1, 0.62, zz], 0.012, 10));
      box(m, [x - 0.12, x + 0.12], [0.5, 0.515], [-0.15, 0.15], 0.006);
      rod(m, [side * 0.25, 0.3, 0], [x - side * 0.1, 0.3, 0], 0.015, 10);
    });
    [-0.065, 0.065].forEach((zz) => {
      put("glass", (m) => lathe(m, [[0.006, 0.1], [0.006, 0.17], [0.05, 0.21], [0.072, 0.28], [0.06, 0.37], [0.02, 0.47], [0.015, 0.53]], { segments: 22, place: moveTo(x, 0, zz) }));
      put({ ...mat("#3aa7d8", 80, 0.5), alpha: 0.7, glass: true }, (m) => lathe(m, [[0, 0.19], [0.048, 0.215], [0.068, 0.28], [0.06, 0.33], [0, 0.33]], { segments: 18, place: moveTo(x, 0, zz) }));
    });
  });
}

// ---- Baths and circulators ----------------------------------------------

function heatingBath(put) {
  bath(put, {
    w: 0.62,
    d: 0.42,
    h: 0.32,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    plinth: { h: 0.025, colour: TEAL },
    panels: [{ x: [-0.16, 0.16], y: [0.05, 0.16], colour: "#d6dadd", screen: { x: [-0.09, 0.03], y: [0.08, 0.14] }, knobs: [[0.09, 0.105, 0.025, "#e9ecef"]], keys: [[-0.13, 0.11, 0.012, TEAL], [0.14, 0.13, 0.01, TEAL]] }],
  });
}

function visibleBath(put) {
  const c = cabinet(put, {
    w: 0.66,
    d: 0.44,
    h: 0.42,
    body: "#d9dde0",
    legs: { h: 0.02, colour: DARK },
    patches: [{ x: [-0.31, -0.11], y: [0.03, 0.39], colour: "#c7cdd1" }],
    doors: [{ x: [-0.08, 0.31], y: [0.04, 0.38], colour: "#d9dde0", window: { x: [-0.06, 0.29], y: [0.06, 0.36], interior: "#a9c4d4" } }],
    panels: [{ x: [-0.28, -0.14], y: [0.22, 0.34], colour: "#1c5f74", screen: { x: [-0.27, -0.15], y: [0.27, 0.32] }, keys: [[-0.21, 0.24, 0.01, "#e9ecef"]] }],
  });
  put("steel", (m) => box(m, [-0.2, 0.18], [c.top, c.top + 0.1], [-0.2, -0.02], 0.01));
  put("#2a2d30", (m) => range(-0.22, 0.26, 7).forEach((x) => disc(m, x, 0.11, 0.014, c.top, c.top + 0.004, 12)));
}

function circulatorBath(put, program) {
  bath(put, {
    w: 0.44,
    d: 0.58,
    h: 0.4,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    rim: 0.05,
    openBack: 0.18,
    inner: "#1d1f21",
    cover: "#1d1f21",
    patches: [{ x: [-0.22, 0.22], y: [0.36, 0.4], colour: GREY }],
    head: { x: 0, z: -0.17, w: 0.2, d: 0.2, h: 0.28, colour: WHITE, face: TEAL, knob: !program },
  });
}

function agitatorBath(put) {
  bath(put, {
    w: 0.56,
    d: 0.42,
    h: 0.32,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    holes: [8, 5],
    lid: "dome",
    lidH: 0.16,
    panels: [{ x: [-0.14, 0.14], y: [0.04, 0.13], colour: "#2f8f8f", screen: { x: [-0.12, 0.0], y: [0.065, 0.115] }, keys: [[0.06, 0.09, 0.012, "#e9ecef"], [0.1, 0.09, 0.012, "#e9ecef"]] }],
  });
}

function refrigeratedCirculator(put) {
  const c = cabinet(put, {
    w: 0.46,
    d: 0.56,
    h: 0.72,
    body: WHITE,
    legs: { h: 0.03, colour: DARK },
    grilles: [{ x: [-0.16, 0.16], y: [0.06, 0.48], n: 9, colour: "#2a2e32" }],
    patches: [{ x: [-0.22, 0.22], y: [0.66, 0.72], colour: GREY }],
  });
  put("#1d1f21", (m) => box(m, [-0.18, 0.18], [c.top, c.top + 0.02], [-0.05, 0.24], 0.01));
  put(WHITE, (m) => box(m, [-0.1, 0.1], [c.top, c.top + 0.26], [-0.26, -0.08], 0.02));
  put(TEAL, (m) => frontPatch(m, [-0.09, 0.09], [c.top + 0.02, c.top + 0.24], -0.0785));
  put("glossBlack", (m) => frontPatch(m, [-0.07, 0.07], [c.top + 0.13, c.top + 0.22], -0.077));
}

function shakingBath(put) {
  bath(put, {
    w: 0.62,
    d: 0.46,
    h: 0.3,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    water: true,
    lid: "gable",
    lidH: 0.14,
    patches: [{ x: [-0.31, 0.31], y: [0.27, 0.3], colour: GREY }],
    panels: [{ x: [0.1, 0.28], y: [0.04, 0.25], colour: TEAL, screen: { x: [0.12, 0.26], y: [0.14, 0.23] }, keys: [[0.19, 0.09, 0.014, "#e9ecef"], [0.19, 0.06, 0.012, "#e9ecef"]] }],
  });
}

function coldTrap(put) {
  const c = cabinet(put, {
    w: 0.5,
    d: 0.56,
    h: 0.82,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    grilles: [{ x: [-0.2, 0.2], y: [0.06, 0.48], n: 12, colour: "#7f878e" }],
    panels: [{ x: [-0.18, 0.1], y: [0.58, 0.74], colour: "#e3e6e8", t: 0.008, screen: { x: [-0.16, -0.06], y: [0.68, 0.72], colour: "#1e5b35" }, keys: [[-0.12, 0.62, 0.016, "#d33"], [-0.05, 0.62, 0.016, "#2a5"]] }],
  });
  put("steel", (m) => [-0.11, 0.11].forEach((x) => disc(m, x, -0.02, 0.09, c.top, c.top + 0.02, 30)));
}

// ---- Desiccators and the autoclave --------------------------------------

function cubicDesiccator(put, vacuum) {
  const w = 0.46;
  const h = 0.52;
  put(CLEAR, (m) => box(m, [-w / 2, w / 2], [0, h], [-0.22, 0.22], 0.012));
  put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => [0.14, 0.26, 0.38].forEach((y) => box(m, [-w / 2 + 0.02, w / 2 - 0.02], [y, y + 0.008], [-0.2, 0.2], 0.003)));
  put("#d8dcdf", (m) => box(m, [-w / 2 + 0.03, w / 2 - 0.03], [0.015, 0.03], [-0.19, 0.19], 0.006));
  put(DARK, (m) => [0.1, 0.42].forEach((y) => box(m, [w / 2 - 0.004, w / 2 + 0.018], [y, y + 0.06], [0.15, 0.2], 0.004)));
  put("steel", (m) => lathe(m, [[0.04, 0], [0.04, 0.02], [0.034, 0.022]], { segments: 30, place: along([-0.15, h - 0.1, 0.22], [0, 0, 1]) }));
  put("#f6f6f4", (m) => lathe(m, [[0.034, 0.018], [0, 0.018]], { segments: 30, place: along([-0.15, h - 0.1, 0.22], [0, 0, 1]) }));
  if (vacuum) put("#e7eaec", (m) => box(m, [-0.06, 0.06], [h - 0.12, h - 0.1], [0.22, 0.25], 0.006));
}

function cylinderDesiccator(put) {
  put("#eef0f1", (m) => lathe(m, [[0, 0], [0.24, 0], [0.24, 0.05], [0.22, 0.06], [0, 0.06]], { segments: 48 }));
  put(CLEAR, (m) => lathe(m, [[0.2, 0.06], [0.2, 0.42], [0.19, 0.44], [0, 0.45]], { segments: 48 }));
  put("#e3e7ea", (m) => disc(m, 0, 0, 0.18, 0.12, 0.13, 40));
  put("#9aa3aa", (m) =>
    range(-0.12, 0.12, 5).forEach((x) =>
      range(-0.12, 0.12, 5).forEach((z) => {
        if (Math.hypot(x, z) < 0.15) disc(m, x, z, 0.008, 0.13, 0.132, 8);
      })
    )
  );
  put({ ...MATERIALS.glass, alpha: 0.3 }, (m) => lathe(m, [[0.04, 0.45], [0.04, 0.48], [0.02, 0.5], [0, 0.5]], { segments: 20 }));
  put("#e7eaec", (m) => lathe(m, [[0.015, 0], [0.015, 0.05]], { segments: 12, place: along([0.24, 0.03, 0], [1, 0, 0]) }));
}

function roundDesiccator(put) {
  put(CLEAR, (m) => lathe(m, [[0.08, 0], [0.16, 0.04], [0.2, 0.12], [0.22, 0.16], [0.24, 0.17]], { segments: 48 }));
  put(CLEAR, (m) => lathe(m, [[0.24, 0.17], [0.23, 0.2], [0.2, 0.28], [0.13, 0.34], [0.05, 0.36], [0.04, 0.4]], { segments: 48 }));
  put("#e3e7ea", (m) => disc(m, 0, 0, 0.17, 0.11, 0.12, 40));
  put("steel", (m) => {
    lathe(m, [[0.012, 0.4], [0.012, 0.46]], { segments: 12 });
    lathe(m, [[0.05, 0], [0.05, 0.02], [0.044, 0.022]], { segments: 30, place: along([0, 0.5, -0.01], [0, 0, 1]) });
  });
  put("#f6f6f4", (m) => lathe(m, [[0.044, 0.018], [0, 0.018]], { segments: 30, place: along([0, 0.5, -0.01], [0, 0, 1]) }));
  put("#c9ccd0", (m) => lathe(m, [[0.012, 0], [0.012, 0.08]], { segments: 10, place: along([0.2, 0.2, 0], [1, 0.2, 0]) }));
}

function autoclave(put) {
  const c = cabinet(put, {
    w: 0.5,
    d: 0.5,
    h: 0.82,
    body: WHITE,
    legs: { h: 0.02, colour: DARK },
    patches: [{ x: [-0.22, 0.22], y: [0.06, 0.66], colour: "#e2e5e7" }],
    panels: [{ x: [-0.2, 0.0], y: [0.72, 0.8], colour: "#d3d7da", t: 0.01, screen: { x: [-0.18, -0.06], y: [0.74, 0.78] } }],
  });
  const lid = moveTo(0.02, 0, 0);
  put("steel", (m) => lathe(m, [[0.21, c.top], [0.21, c.top + 0.03], [0.19, c.top + 0.04]], { segments: 48, place: lid }));
  put(TEAL, (m) => lathe(m, [[0.19, c.top + 0.03], [0.19, c.top + 0.07], [0.16, c.top + 0.09], [0.06, c.top + 0.1], [0, c.top + 0.1]], { segments: 48, place: lid }));
  put("steel", (m) => {
    rod(m, [0.02, c.top + 0.1, 0], [0.02, c.top + 0.17, 0], 0.016, 12);
    torus(m, 0.14, 0.012, { segments: 40, sides: 8, place: moveTo(0.02, c.top + 0.17, 0) });
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * TAU;
      rod(m, [0.02, c.top + 0.17, 0], [0.02 + Math.cos(a) * 0.14, c.top + 0.17, Math.sin(a) * 0.14], 0.007, 8);
    }
  });
}

// ---- The range -------------------------------------------------------------

// A builder is a function (put, add) or a shaker-base spec.
const BUILDERS = {
  acidCabinet: acidCabinets,
  autoclave,
  coldTrap,
  shakerCompact: SHAKERS.compact,
  cubicDesiccator: (put) => cubicDesiccator(put, false),
  dryCabinet,
  shakerDual: SHAKERS.dual,
  filteringCabinet: (put) => glassCabinet(put, { w: 0.66, d: 0.6, h: 1.25, rows: 4, double: false, display: true }),
  fireCabinet30: (put) => {
    fireCabinet(put, [-0.52, 0], 0.52, 1.55, false);
    fireCabinet(put, [0.26, 0], 0.92, 1.62, true);
  },
  fireCabinet90: (put) => {
    fireCabinet(put, [-0.56, 0], 0.62, 1.85, false);
    fireCabinet(put, [0.3, 0], 1.0, 1.95, true);
  },
  ovenForced: (put) => benchOven(put, { window: "large" }),
  ovenLarge: floorOven,
  funnelShaker,
  gasCabinet,
  shakerGeneral: SHAKERS.general,
  heatingBath,
  visibleBath,
  circulator: (put) => circulatorBath(put, false),
  circulatorProgram: (put) => circulatorBath(put, true),
  agitatorBath,
  heatingShaker: SHAKERS.heating,
  floorShaker: floorIncubatedShaker,
  multiStackShaker: (put, add) => multiStack(add),
  stackableShaker,
  tabletopShaker: tabletopIncubatedShaker,
  microplateShaker: SHAKERS.microplate,
  multipurposeCabinet: (put) => glassCabinet(put, { w: 0.76, d: 0.45, h: 1.8, rows: 5, body: "#e4e7ea", bottles: true }),
  ovenNatural: (put) => benchOven(put, { window: "none" }),
  ovenNaturalWindow: (put) => benchOven(put, { window: "small" }),
  stabilityChamber: (put) => {
    stabilityChamber(put, [-0.42, 0], 0.88, 1.75);
    stabilityChamber(put, [0.42, 0], 0.7, 1.15);
  },
  plantChamber,
  shakerProgram: SHAKERS.program,
  refrigeratedCirculator,
  rockingShaker: SHAKERS.rocking,
  shakingBath,
  chamberBasic,
  chamberTable,
  chamberLowT,
  vacuumDesiccator: (put) => cubicDesiccator(put, true),
  cylinderDesiccator,
  roundDesiccator,
  ovenVacuum: vacuumOven,
};

export default function build(variant) {
  const spec = BUILDERS[variant] ?? BUILDERS.ovenForced;
  const { parts, add } = collector();
  const put = painter(add);
  if (typeof spec === "function") spec(put, add);
  else shakerBase(put, spec);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
