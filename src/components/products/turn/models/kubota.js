// KUBOTA centrifuges, drawn from the product photos: benchtop, refrigerated
// benchtop with the cooling unit at the side, floor-standing, high-speed and
// large-capacity models, and the micro centrifuges. Lid on top, control
// strip and accent line on the front. Displays left blank; no lettering.

import { cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo, rod, torus } from "./kit";

const WHITE = "#f1f2f2";
const LIME = "#c9df3a";
const ORANGE = "#f0a23a";
const DARK = "#2a2d30";
const LAVENDER = "#d8d8e0";
const NAVY = "#3a4a8a";

/** Round buttons in a row on a front panel. */
function buttons(put, xs, y, z, colours, r = 0.014) {
  xs.forEach((x, i) => put(colours[i % colours.length], (m) => lathe(m, [[r, 0], [r, 0.006], [0, 0.008]], { segments: 18, place: along([x, y, z], [0, 0, 1]) })));
}

/**
 * A centrifuge cabinet: body, lid outline on top, a control strip along the
 * top of the front, an accent line, optional cooling unit at the side.
 */
function centrifuge(put, o) {
  const { w, d, h, body = WHITE, lid = null, accent = LIME, side = null, legs = { h: 0.02, colour: DARK, inset: 0.05 } } = o;
  const x0 = side ? -side.w / 2 : 0;
  const c = cabinet(put, {
    at: [x0, 0],
    w,
    d,
    h,
    body,
    radius: 0.04,
    legs,
    patches: [
      ...(accent ? [{ x: [-w / 2 + 0.005, w / 2 - 0.005], y: [h * (o.accentAt ?? 0.62), h * (o.accentAt ?? 0.62) + 0.012], colour: accent }] : []),
      ...(o.panel ? [{ x: o.panel.x, y: o.panel.y, colour: o.panel.colour ?? "#e3e5e8" }] : []),
    ],
    panels: o.display ? [{ x: o.display.x, y: o.display.y, colour: o.display.colour ?? DARK, t: 0.008, screen: o.display.screen }] : [],
    grilles: o.grille ? [o.grille] : [],
  });
  const lidR = Math.min(w, d) * 0.38;
  if (lid) put(lid, (m) => box(m, [x0 - w / 2 + 0.015, x0 + w / 2 - 0.015], [c.top - 0.004, c.top + 0.012], [-d / 2 + 0.015, d / 2 - 0.05], 0.03));
  put("#c9ccd0", (m) => torus(m, lidR, 0.003, { segments: 48, sides: 6, place: moveTo(x0, c.top + (lid ? 0.012 : 0.001), -0.02) }));
  put("#9aa0a6", (m) => disc(m, x0, -0.02, 0.01, c.top, c.top + (lid ? 0.016 : 0.004), 16));
  if (side) {
    cabinet(put, { at: [x0 + w / 2 + side.w / 2 - 0.01, -0.02], w: side.w, d: d - 0.04, h: side.h, body: WHITE, radius: 0.03, legs, grilles: [{ x: [-side.w / 2 + 0.02, side.w / 2 - 0.02], y: [0.05, side.h - 0.05], n: 10, colour: "#d9dcde" }] });
  }
  if (o.pod) {
    const [px, pz] = [x0 + w / 2 - 0.12, -d / 2 + 0.06];
    put("#d9dcde", (m) => rod(m, [px, c.top, pz], [px, c.top + 0.12, pz], 0.02, 12));
    put(WHITE, (m) => box(m, [px - 0.12, px + 0.12], [c.top + 0.1, c.top + 0.2], [pz - 0.03, pz + 0.04], 0.03));
    put(NAVY, (m) => frontPatch(m, [px - 0.1, px + 0.1], [c.top + 0.12, c.top + 0.18], pz + 0.041));
  }
  if (o.buttons) buttons(put, range(o.buttons.x[0] + x0, o.buttons.x[1] + x0, o.buttons.n), o.buttons.y + (legs?.h ?? 0), d / 2 + 0.01, o.buttons.colours, o.buttons.r);
}

const BENCH = { w: 0.5, d: 0.6, h: 0.36 };
const CONTROL = { x: [-0.2, 0.2], y: [0.27, 0.33], screen: { x: [-0.18, -0.05], y: [0.285, 0.32] } };
const KEYS = (y) => ({ x: [0.0, 0.17], y, n: 4, colours: ["#d8d8d8", "#e5d33a", "#d94a4a", "#9bd35a"] });

const BUILDERS = {
  s300t: (put) => centrifuge(put, { ...BENCH, h: 0.42, display: { ...CONTROL, y: [0.33, 0.39], screen: { x: [-0.18, -0.05], y: [0.345, 0.38] } }, buttons: KEYS(0.36), accentAt: 0.68 }),
  s500t: (put) => centrifuge(put, { ...BENCH, w: 0.58, display: CONTROL, buttons: KEYS(0.3) }),
  s700t: (put) => centrifuge(put, { ...BENCH, w: 0.64, h: 0.34, display: { ...CONTROL, y: [0.25, 0.31], screen: { x: [-0.18, -0.05], y: [0.265, 0.3] } }, buttons: KEYS(0.28) }),
  plateSpin: (put) => centrifuge(put, { ...BENCH, h: 0.4, accent: ORANGE, display: { ...CONTROL, y: [0.31, 0.37], screen: { x: [-0.18, -0.05], y: [0.325, 0.36] } }, buttons: KEYS(0.34), accentAt: 0.64 }),
  m500tr: (put) => centrifuge(put, { ...BENCH, w: 0.52, h: 0.3, accent: ORANGE, side: { w: 0.22, h: 0.3 }, display: { x: [-0.15, 0.15], y: [0.2, 0.25], screen: { x: [-0.13, -0.02], y: [0.21, 0.24] } }, buttons: { ...KEYS(0.225), x: [0.03, 0.12], n: 3 }, accentAt: 0.5 }),
  s300tr: (put) => centrifuge(put, { ...BENCH, h: 0.42, side: { w: 0.24, h: 0.42 }, display: { ...CONTROL, y: [0.33, 0.39], screen: { x: [-0.18, -0.05], y: [0.345, 0.38] } }, buttons: KEYS(0.36), accentAt: 0.5 }),
  s700tr: (put) => centrifuge(put, { ...BENCH, w: 0.56, h: 0.34, side: { w: 0.3, h: 0.32 }, display: { ...CONTROL, y: [0.25, 0.31], screen: { x: [-0.18, -0.05], y: [0.265, 0.3] } }, buttons: KEYS(0.28), accentAt: 0.45 }),
  s500fr: (put) => centrifuge(put, { w: 0.55, d: 0.65, h: 0.85, display: { x: [-0.2, 0.2], y: [0.76, 0.82], screen: { x: [-0.18, -0.05], y: [0.775, 0.81] } }, buttons: KEYS(0.79), accentAt: 0.82, legs: { h: 0.04, type: "castors", colour: DARK } }),
  s700fr: (put) => centrifuge(put, { w: 0.6, d: 0.68, h: 0.88, display: { x: [-0.2, 0.2], y: [0.79, 0.85], screen: { x: [-0.18, -0.05], y: [0.805, 0.84] } }, buttons: KEYS(0.82), accentAt: 0.8, legs: { h: 0.04, type: "castors", colour: DARK } }),
  highCapacity8730: (put) => centrifuge(put, { w: 0.68, d: 0.72, h: 0.92, body: LAVENDER, accent: null, panel: { x: [-0.3, 0.3], y: [0.84, 0.88], colour: NAVY }, buttons: { x: [-0.12, 0.08], y: 0.86, n: 4, colours: ["#f0a23a"] }, legs: { h: 0.04, type: "castors", colour: DARK } }),
  highSpeed6000: (put) => centrifuge(put, { w: 0.62, d: 0.7, h: 0.88, body: LAVENDER, accent: null, panel: { x: [-0.27, 0.27], y: [0.8, 0.85], colour: NAVY }, buttons: { x: [-0.16, 0.1], y: 0.825, n: 4, colours: ["#f0a23a"] }, legs: { h: 0.04, type: "castors", colour: DARK } }),
  highSpeed7000: (put) => centrifuge(put, { w: 0.66, d: 0.72, h: 0.9, body: LAVENDER, accent: null, panel: { x: [-0.29, 0.29], y: [0.82, 0.87], colour: NAVY }, buttons: { x: [-0.16, 0.1], y: 0.845, n: 4, colours: ["#f0a23a"] }, grille: { x: [0.24, 0.3], y: [0.05, 0.4], n: 10, colour: "#b9bcc6" }, legs: { h: 0.04, type: "castors", colour: DARK } }),
  hybrid6200: (put) => centrifuge(put, { w: 0.56, d: 0.66, h: 0.86, body: "#e3e7ef", accent: null, panel: { x: [-0.25, 0.25], y: [0.77, 0.83], colour: NAVY }, buttons: { x: [-0.14, 0.12], y: 0.8, n: 3, colours: ["#f0a23a"] }, legs: { h: 0.05, type: "castors", colour: DARK } }),
  large9925: (put) => centrifuge(put, { w: 0.8, d: 0.75, h: 0.82, lid: "#2f3134", accent: null, display: { x: [0.18, 0.28], y: [0.42, 0.66], colour: "#1c1e20" }, buttons: { x: [0.21, 0.25], y: 0.62, n: 2, colours: ["#4bc16a", "#e5a63a"] }, pod: true, legs: { h: 0.04, colour: DARK, inset: 0.06 } }),
  micro3300: (put) => centrifuge(put, { w: 0.4, d: 0.42, h: 0.28, body: "#d6d8dc", lid: "#4f6fc0", accent: null, panel: { x: [-0.17, 0.17], y: [0.06, 0.22], colour: NAVY }, display: { x: [-0.14, 0.04], y: [0.16, 0.2], colour: "#1c1e20", screen: { x: [-0.13, 0.03], y: [0.165, 0.195], colour: "#5a1a1a" } }, buttons: { x: [-0.1, 0.1], y: 0.1, n: 3, colours: ["#e14b4b", "#f2f3f3", "#4bc16a"], r: 0.02 } }),
  micro3520: (put) => centrifuge(put, { w: 0.36, d: 0.48, h: 0.34, accent: null, panel: { x: [-0.16, 0.16], y: [0.18, 0.28], colour: "#3a5aa8" }, grille: { x: [-0.14, 0.14], y: [0.03, 0.15], n: 9, colour: "#9aa0a6" }, buttons: { x: [-0.1, 0.1], y: 0.23, n: 3, colours: ["#f0a23a", "#f2f3f3", "#e14b4b"], r: 0.02 } }),
  tabletop5500: (put) => centrifuge(put, { w: 0.5, d: 0.56, h: 0.3, lid: "#efe9d8", accent: null, side: { w: 0.22, h: 0.28 }, panel: { x: [-0.22, 0.22], y: [0.18, 0.24], colour: NAVY }, buttons: { x: [-0.12, 0.12], y: 0.21, n: 5, colours: ["#f0a23a", "#f2f3f3"] } }),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.s500t)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
