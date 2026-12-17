// ZEISS microscopes, drawn from the product photos: upright, inverted and
// stereo/zoom stands with their heads, objectives, stages and focus knobs;
// the Axioscan and Celldiscoverer enclosures. White stands with ZEISS blue
// accents. Eyepieces and objectives are plain; no lettering or logos.

import { cabinet, painter, range, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe } from "./kit";

const WHITE = "#f2f3f4";
const BLUE = "#2f3d9c";
const BLACK = "#1c1d1f";
const GREY = "#c9cdd1";

// ---- Parts -----------------------------------------------------------------

/** A cylinder from a point along a direction (eyepiece tubes, objectives). */
function tubeAlong(put, colour, from, dir, length, r, r2 = r) {
  put(colour, (m) => lathe(m, [[0, 0], [r, 0], [r, 0], [r2, length], [r2, length], [0, length]], { segments: 20, place: along(from, dir) }));
}

/** Binocular head: a tilted body with two eyepiece tubes toward the viewer. */
function binocular(put, x, y, z, { spread = 0.032, length = 0.09, colour = WHITE, tilt = [0, 0.62, 0.78] } = {}) {
  put(colour, (m) => box(m, [x - 0.05, x + 0.05], [y, y + 0.05], [z - 0.06, z + 0.03], 0.02));
  [-1, 1].forEach((s) => {
    tubeAlong(put, colour, [x + s * spread, y + 0.03, z + 0.01], tilt, length * 0.6, 0.019, 0.017);
    tubeAlong(put, BLACK, [x + s * spread, y + 0.03 + tilt[1] * length * 0.6, z + 0.01 + tilt[2] * length * 0.6], tilt, length * 0.45, 0.017, 0.02);
  });
}

/** A nosepiece with objectives pointing down (or up, dir = 1). */
function objectives(put, x, y, z, { n = 5, dir = -1, r = 0.045 } = {}) {
  put("aluminium", (m) => lathe(m, [[0, 0], [r, 0], [r * 0.9, 0.02], [0, 0.025]], { segments: 30, place: along([x, y, z], [0, -dir, 0]) }));
  range(0, n - 1, n).forEach((i) => {
    const a = (i / n) * Math.PI * 2;
    const ox = x + Math.cos(a) * r * 0.6;
    const oz = z + Math.sin(a) * r * 0.6;
    tubeAlong(put, i === 0 ? "#3a3d40" : "steel", [ox, y + dir * 0.01, oz], [Math.cos(a) * 0.15, dir, Math.sin(a) * 0.15], 0.05 + (i % 2) * 0.01, 0.011, 0.007);
  });
}

/** Focus knobs either side at (y, z), a big one and a fine one. */
function knobs(put, x0, x1, y, z, r = 0.035, colour = BLACK) {
  put(colour, (m) =>
    [
      [x0, -1],
      [x1, 1],
    ].forEach(([x, s]) => {
      lathe(m, [[0, 0], [r, 0], [r, 0.022], [0, 0.022]], { segments: 26, place: along([x, y, z], [s, 0, 0]) });
      lathe(m, [[0, 0.022], [r * 0.6, 0.022], [r * 0.6, 0.04], [0, 0.04]], { segments: 20, place: along([x, y, z], [s, 0, 0]) });
    })
  );
}

/** A mechanical stage: black plate with a slide holder. */
function stage(put, [x0, x1], y, [z0, z1]) {
  put(BLACK, (m) => box(m, [x0, x1], [y, y + 0.016], [z0, z1], 0.008));
  put("#3a3d40", (m) => box(m, [x0 + 0.02, x0 + 0.08], [y + 0.016, y + 0.024], [z0 + 0.02, z1 - 0.02], 0.004));
  put({ color: [0.8, 0.88, 0.95], shine: 120, spec: 0.8, alpha: 0.4, glass: true }, (m) => box(m, [x0 + 0.08, x0 + 0.15], [y + 0.016, y + 0.019], [-0.012, 0.012].map((v) => v + (z0 + z1) / 2), 0.002));
}

/** A camera on top or at the side. */
export function camera(put, x, y, z, colour = BLUE, w = 0.07) {
  put(colour, (m) => box(m, [x - w / 2, x + w / 2], [y, y + 0.045], [z - 0.035, z + 0.035], 0.015));
  put(BLACK, (m) => disc(m, x, z, 0.018, y - 0.02, y, 18));
}

// ---- Stands ----------------------------------------------------------------

/** Upright microscope: base, C-arm with blue back strip, stage, nosepiece, head. */
export function upright(put, { cam = null, size = 1, fluorescence = false, light = false }) {
  const s = size;
  cabinet(put, { at: [0, -0.02], w: 0.26 * s, d: 0.3 * s, h: 0.07 * s, body: WHITE, radius: 0.035 * s, legs: { h: 0.006, colour: BLACK, inset: 0.04 } });
  put(WHITE, (m) => box(m, [-0.055 * s, 0.055 * s], [0.07 * s, 0.46 * s], [-0.17 * s, -0.07 * s], 0.025 * s));
  put(BLUE, (m) => box(m, [-0.03 * s, 0.03 * s], [0.12 * s, 0.42 * s], [-0.176 * s, -0.17 * s], 0.006));
  put(WHITE, (m) => box(m, [-0.06 * s, 0.06 * s], [0.38 * s, 0.47 * s], [-0.17 * s, 0.05 * s], 0.025 * s));
  if (fluorescence) put(GREY, (m) => box(m, [-0.07 * s, 0.07 * s], [0.4 * s, 0.46 * s], [-0.26 * s, -0.17 * s], 0.02 * s));
  objectives(put, 0, 0.375 * s, 0.0, { n: 5, r: 0.04 * s });
  put(WHITE, (m) => box(m, [-0.03 * s, 0.03 * s], [0.2 * s, 0.26 * s], [-0.08 * s, -0.02 * s], 0.01));
  stage(put, [-0.11 * s, 0.11 * s], 0.25 * s, [-0.07 * s, 0.09 * s]);
  put(BLACK, (m) => disc(m, 0, 0.0, 0.028 * s, 0.205 * s, 0.245 * s, 24));
  put(light ? "#f6e9a8" : "#9aa0a6", (m) => disc(m, 0, 0.0, 0.03 * s, 0.07 * s, 0.075 * s, 24));
  knobs(put, -0.055 * s, 0.055 * s, 0.16 * s, -0.11 * s, 0.035 * s);
  binocular(put, 0, 0.47 * s, 0.02 * s);
  if (cam) camera(put, 0, 0.52 * s, -0.08 * s, cam);
}

/** Inverted microscope: low base with the head in front, stage over the objectives, illuminator pillar behind. */
function inverted(put, { cam = null, pillar = WHITE, wide = 1, screen = false, sideBox = false }) {
  cabinet(put, { at: [0, -0.03], w: 0.28 * wide, d: 0.36, h: 0.17, body: WHITE, radius: 0.035, legs: { h: 0.006, colour: BLACK, inset: 0.04 } });
  put(WHITE, (m) => box(m, [-0.06, 0.06], [0.12, 0.22], [0.1, 0.2], 0.02));
  binocular(put, 0, 0.2, 0.17, { tilt: [0, 0.55, 0.83] });
  objectives(put, 0, 0.19, -0.02, { n: 5, dir: 1, r: 0.04 });
  put(WHITE, (m) => box(m, [-0.12 * wide, 0.12 * wide], [0.17, 0.22], [-0.12, 0.06], 0.012));
  stage(put, [-0.2 * wide, 0.2 * wide], 0.25, [-0.1, 0.08]);
  put(pillar, (m) => box(m, [-0.045, 0.045], [0.17, 0.66], [-0.24, -0.16], 0.02));
  put(pillar, (m) => box(m, [-0.05, 0.05], [0.56, 0.66], [-0.24, 0.0], 0.02));
  put(BLACK, (m) => disc(m, 0, -0.02, 0.035, 0.42, 0.56, 28));
  put("aluminium", (m) => disc(m, 0, -0.02, 0.04, 0.4, 0.42, 28));
  knobs(put, -0.14 * wide, 0.14 * wide, 0.09, 0.0, 0.035);
  if (cam) camera(put, -0.17 * wide, 0.12, 0.04, cam, 0.06);
  if (sideBox) put("#2a2c2e", (m) => box(m, [0.14 * wide, 0.22 * wide], [0.06, 0.2], [-0.12, 0.08], 0.02));
  if (screen) {
    put(BLACK, (m) => box(m, [-0.025, 0.025], [0.66, 0.72], [-0.22, -0.18], 0.006));
    put(BLACK, (m) => box(m, [-0.2, 0.2], [0.7, 0.98], [-0.2, -0.18], 0.012));
    put("#3a2a33", (m) => frontPatch(m, [-0.19, 0.19], [0.71, 0.97], -0.1795));
  }
}

/** Stereo or zoom microscope: base plate, column, focus drive, zoom body, head. */
function stereo(put, { body = WHITE, zoomKnobs = BLUE, column = WHITE, strip = BLUE, scale = 1, cam = null, base = WHITE, arm = false, terminal = false }) {
  const s = scale;
  cabinet(put, { at: [0, -0.02], w: 0.3 * s, d: 0.3 * s, h: 0.05 * s, body: base, radius: 0.06 * s, legs: { h: 0.006, colour: BLACK, inset: 0.05 } });
  put(GREY, (m) => disc(m, 0, 0.02 * s, 0.07 * s, 0.055 * s, 0.06 * s, 36));
  put(column, (m) => box(m, [-0.03 * s, 0.03 * s], [0.05 * s, 0.6 * s], [-0.16 * s, -0.1 * s], 0.012 * s));
  if (strip) put(strip, (m) => frontPatch(m, [-0.012 * s, 0.012 * s], [0.08 * s, 0.56 * s], -0.0998 * s));
  put(WHITE, (m) => box(m, [-0.045 * s, 0.045 * s], [0.3 * s, 0.4 * s], [-0.17 * s, -0.07 * s], 0.015 * s));
  knobs(put, -0.045 * s, 0.045 * s, 0.35 * s, -0.12 * s, 0.032 * s);
  put(body, (m) => box(m, [-0.065 * s, 0.065 * s], [0.3 * s, 0.44 * s], [-0.08 * s, 0.06 * s], 0.025 * s));
  [-1, 1].forEach((side) => put(zoomKnobs, (m) => lathe(m, [[0, 0], [0.038 * s, 0], [0.04 * s, 0.03 * s], [0.03 * s, 0.045 * s], [0, 0.045 * s]], { segments: 28, place: along([side * 0.065 * s, 0.37 * s, -0.01 * s], [side, 0, 0]) })));
  put(BLACK, (m) => disc(m, 0, -0.01 * s, 0.04 * s, 0.24 * s, 0.3 * s, 28));
  put("#3a3d40", (m) => disc(m, 0, -0.01 * s, 0.045 * s, 0.22 * s, 0.24 * s, 28));
  binocular(put, 0, 0.44 * s, 0.0, { spread: 0.03 * s, length: 0.08 * s });
  if (cam) camera(put, 0, 0.5 * s, -0.06 * s, cam, 0.08 * s);
  if (arm) put(BLACK, (m) => box(m, [-0.03 * s, 0.03 * s], [0.58 * s, 0.61 * s], [-0.2 * s, -0.1 * s], 0.01));
  if (terminal) wedge(put, { x: 0.26 * s, z: 0.06, w: 0.14 * s, d: 0.1 * s, back: 0.07 * s, front: 0.02, colour: WHITE, radius: 0.012, screen: 0.012 });
}

/** Smart Zoom 5: base with a blue foot line, wide black stage, tall optics housing. */
function smartZoom(put) {
  cabinet(put, { at: [0, -0.02], w: 0.34, d: 0.34, h: 0.1, body: WHITE, radius: 0.03, plinth: { h: 0.016, colour: BLUE } });
  stage(put, [-0.24, 0.24], 0.17, [-0.1, 0.12]);
  put(WHITE, (m) => box(m, [-0.1, 0.1], [0.1, 0.17], [-0.06, 0.08], 0.02));
  put(WHITE, (m) => box(m, [-0.06, 0.06], [0.1, 0.4], [-0.2, -0.12], 0.02));
  put(WHITE, (m) => box(m, [-0.09, 0.09], [0.36, 0.5], [-0.18, 0.06], 0.02));
  put(WHITE, (m) => box(m, [-0.05, 0.05], [0.5, 0.74], [-0.18, -0.08], 0.015));
  put("aluminium", (m) => disc(m, 0, 0.0, 0.035, 0.29, 0.36, 28));
  put(BLACK, (m) => disc(m, 0, 0.0, 0.028, 0.27, 0.29, 24));
}

function axioscan(put) {
  cabinet(put, { w: 0.62, d: 0.56, h: 0.6, body: WHITE, radius: 0.08, legs: { h: 0.01, colour: BLACK, inset: 0.06 } });
  put(WHITE, (m) => box(m, [-0.28, 0.28], [0.6, 0.66], [-0.24, 0.2], 0.1));
  put("#1d2733", (m) => frontPatch(m, [0.08, 0.27], [0.06, 0.38], 0.2815));
  put("#3a63c4", (m) => range(0.08, 0.36, 9).forEach((y) => frontPatch(m, [0.09, 0.26], [y, y + 0.006], 0.282)));
  put(BLACK, (m) => box(m, [0.31, 0.36], [0.4, 0.5], [0.0, 0.16], 0.02));
  put("#e3e6e9", (m) => frontPatch(m, [-0.26, 0.04], [0.06, 0.18], 0.2805));
}

function celldiscoverer(put) {
  cabinet(put, { w: 0.92, d: 0.5, h: 0.42, body: WHITE, radius: 0.06, legs: { h: 0.012, colour: BLACK, inset: 0.06 } });
  put(GREY, (m) => box(m, [0.18, 0.47], [0.012, 0.44], [-0.24, 0.26], 0.08));
  put("#1d1f21", (m) => frontPatch(m, [0.24, 0.42], [0.22, 0.38], 0.2615));
  put("glossBlack", (m) => frontPatch(m, [-0.06, 0.04], [0.26, 0.31], 0.2515));
}

const BUILDERS = {
  imager2: (put) => upright(put, { size: 1.15, fluorescence: true, cam: BLUE }),
  observer: (put) => inverted(put, { wide: 1.1, cam: BLUE, sideBox: true }),
  zoomV16: (put) => stereo(put, { column: "#5b6db8", strip: BLUE, scale: 1.25, cam: BLUE, base: "#e6e8ea", terminal: true }),
  axiolab5: (put) => upright(put, { cam: BLUE }),
  axioscan,
  axioscope5: (put) => upright(put, { cam: BLUE, fluorescence: true }),
  axiovert5digital: (put) => inverted(put, { screen: true }),
  axiovert5: (put) => inverted(put, { cam: BLUE, sideBox: true }),
  axiovert7: (put) => inverted(put, { wide: 1.15, cam: BLUE }),
  celldiscoverer,
  primostar1: (put) => upright(put, { size: 0.95, light: true }),
  primostar3: (put) => upright(put, { size: 0.95, light: true }),
  primovert: (put) => inverted(put, { pillar: GREY, wide: 0.9 }),
  smartZoom,
  stemi355: (put) => stereo(put, { zoomKnobs: BLACK, strip: null }),
  stemi508: (put) => stereo(put, { zoomKnobs: BLACK, strip: null, cam: BLUE, arm: true }),
  discoveryV8: (put) => stereo(put, { scale: 1.15 }),
  discoveryV12: (put) => stereo(put, { scale: 1.2, terminal: true }),
  discoveryV20: (put) => stereo(put, { scale: 1.3, cam: BLUE, terminal: true }),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.axiolab5)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
