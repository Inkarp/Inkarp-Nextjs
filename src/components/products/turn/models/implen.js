// Implen NanoPhotometer range, drawn from the product photos: the
// white-bodied C40, N30 Touch and N60/N50 with their black glass tops and
// raised touchscreens, the black N120 and NP80 with their sample arms, and
// the OD600 with its sloping screen and cuvette holder. Screens are left
// blank; no lettering, logos or readings.

import { cabinet, painter, topPatch, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, placed, pose } from "./kit";

const WHITE = "#f2f3f4";
const BLACK = "#1b1c1e";
const GLASS_TOP = { color: [0.07, 0.07, 0.08], shine: 140, spec: 1 };

/** A screen on a stand at the back, leaning back by `tilt`. */
function screen(put, { y, z, w = 0.28, h = 0.17, tilt = 0.25, frame = BLACK }) {
  const at = pose({ y, z, tiltX: -tilt });
  put(frame, (m) => placed(m, at, (mm) => box(mm, [-w / 2, w / 2], [0, h], [-0.012, 0.004], 0.012)));
  put("glossBlack", (m) => placed(m, at, (mm) => frontPatch(mm, [-w / 2 + 0.012, w / 2 - 0.012], [0.012, h - 0.012], 0.0045)));
  put(BLACK, (m) => box(m, [-0.04, 0.04], [y - 0.02, y + 0.02], [z - 0.03, z + 0.0], 0.008));
}

function body(put, { colour = WHITE, w = 0.3, d = 0.32, h = 0.2 }) {
  const c = cabinet(put, { w, d, h, body: colour, radius: 0.035, legs: { h: 0.008, colour: "#2a2c2e", inset: 0.04 } });
  put(GLASS_TOP, (m) => box(m, [-w / 2 + 0.002, w / 2 - 0.002], [c.top - 0.004, c.top + 0.006], [-d / 2 + 0.002, d / 2 - 0.002], 0.034));
  put("#3a3c3f", (m) => frontPatch(m, [w / 2 - 0.06, w / 2 - 0.03], [0.03, 0.045], c.front + 0.0015));
  put("#c9362c", (m) => lathe(m, [[0.012, 0], [0.012, 0.002], [0, 0.002]], { segments: 16, place: along([-w / 2 + 0.04, 0.035, c.front], [0, 0, 1]) }));
  return c.top + 0.006;
}

function port(put, x, z, top, r = 0.03) {
  put("#2e3033", (m) => disc(m, x, z, r, top, top + 0.004, 32));
  put("#5b6066", (m) => disc(m, x, z, r * 0.55, top + 0.004, top + 0.006, 24));
}

function c40(put) {
  const top = body(put, {});
  port(put, 0, 0.02, top, 0.04);
  screen(put, { y: top + 0.04, z: -0.12, tilt: 0.12 });
}

function n30(put) {
  const top = body(put, { d: 0.34 });
  put("#2a2c2f", (m) => box(m, [-0.05, 0.05], [top, top + 0.06], [-0.02, 0.07], 0.015));
  put("#3a3d40", (m) => box(m, [-0.045, 0.045], [top + 0.06, top + 0.065], [-0.015, 0.065], 0.012));
  screen(put, { y: top + 0.04, z: -0.12, tilt: 0.55 });
}

function n60(put) {
  const top = body(put, {});
  put("#2a2c2f", (m) => box(m, [-0.06, 0.06], [top, top + 0.05], [-0.06, 0.05], 0.012));
  port(put, 0, 0.1, top, 0.035);
  screen(put, { y: top + 0.06, z: -0.13, tilt: 0.08 });
}

function n120(put) {
  const top = body(put, { colour: BLACK, w: 0.32, d: 0.34, h: 0.22 });
  put("#2e3033", (m) => box(m, [-0.12, 0.08], [top, top + 0.02], [-0.02, 0.04], 0.01));
  put("steel", (m) => box(m, [-0.11, 0.07], [top + 0.02, top + 0.024], [0.0, 0.02], 0.004));
  put("#2a2c2f", (m) => placed(m, pose({ x: -0.02, y: top + 0.02, z: -0.04, tiltX: -0.9 }), (mm) => box(mm, [-0.11, 0.11], [0, 0.04], [0, 0.18], 0.012)));
  put("#5b6066", (m) => placed(m, pose({ x: -0.02, y: top + 0.02, z: -0.04, tiltX: -0.9 }), (mm) => box(mm, [-0.09, 0.09], [0.04, 0.046], [0.03, 0.15], 0.006)));
  screen(put, { y: top + 0.04, z: -0.14, tilt: 0.35, w: 0.26 });
  put("#5b6066", (m) => disc(m, 0.12, 0.1, 0.012, top, top + 0.004, 16));
}

function np80(put) {
  const top = body(put, { colour: BLACK, w: 0.32, d: 0.34, h: 0.22 });
  port(put, -0.02, 0.04, top, 0.035);
  port(put, 0.09, 0.0, top, 0.03);
  put("#2a2c2f", (m) => box(m, [-0.05, 0.01], [top, top + 0.03], [-0.07, -0.03], 0.008));
  put("#2a2c2f", (m) => placed(m, pose({ x: -0.02, y: top + 0.025, z: -0.05, tiltX: -0.25 }), (mm) => box(mm, [-0.035, 0.035], [0, 0.11], [-0.012, 0.012], 0.012)));
  put("#c9ccd0", (m) => lathe(m, [[0.018, 0], [0.018, 0.006], [0, 0.007]], { segments: 18, place: along([-0.02, top + 0.11, -0.022], [0, 0.25, 1]) }));
  screen(put, { y: top + 0.04, z: -0.14, tilt: 0.3 });
}

function od600(put) {
  const b = wedge(put, { w: 0.24, d: 0.3, back: 0.13, front: 0.07, crease: 0.42, colour: WHITE, radius: 0.04, screen: false, foot: "#bfe1f2", footH: 0.008 });
  const c = -0.15 + 0.3 * 0.42;
  put(GLASS_TOP, (m) => topPatch(m, [-0.115, 0.115], [-0.14, c], 0.13 + 0.01));
  put(GLASS_TOP, (m) => b.patch(m, [-0.115, 0.115], [c, 0.14], 0.01));
  put("glossBlack", (m) => b.patch(m, [-0.1, 0.05], [c + 0.02, 0.13], 0.011));
  put("#2a2c2f", (m) => box(m, [-0.035, 0.035], [0.135, 0.18], [-0.1, -0.04], 0.008));
  put("#3f4246", (m) => box(m, [-0.025, 0.025], [0.18, 0.2], [-0.09, -0.05], 0.006));
  put("#c9ccd0", (m) => frontPatch(m, [0.07, 0.1], [0.025, 0.04], 0.1515));
}

const BUILDERS = { c40, n30, n60, n120, np80, od600 };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.n60)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
