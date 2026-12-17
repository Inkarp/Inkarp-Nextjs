// Sonics Vibra-Cell probe sonicators, drawn from the product photos: the
// stand (cast base plate, rod, clamp) holding the converter and probe, its
// cable, and the generator beside it, from the small VC 50 and VCX 130 to
// the keypad generators of the VCX 500 / 750 and the wide VCX 1500 / 2000.
// Sample beakers are left out. No lettering, logos or readings.

import { cable, painter, range, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo } from "./kit";

const BASE = "#2d3033";
const CASE = "#d9dbd8";
const PANEL = "#c4c7c4";

function key(put, x, y, z, colour = "#f1f2f2", r = 0.008, normal = [0, 0, 1]) {
  put(colour, (m) => lathe(m, [[r, 0], [r, 0.004], [0, 0.005]], { segments: 12, place: along([x, y, z], normal) }));
}

/** Stand: base plate, rod behind, clamp arm; converter (radius cr, length cl) and probe down to its tip. */
function stand(put, { x = -0.2, rodH = 0.62, cr = 0.02, cl = 0.12, cy = 0.32, probe = 0.12, pr = 0.007, horn = 0.07 }) {
  const rz = -0.09;
  put(BASE, (m) => box(m, [x - 0.12, x + 0.12], [0, 0.02], [-0.13, 0.11], 0.015));
  put("steel", (m) => disc(m, x, rz, 0.009, 0.02, rodH, 16));
  const ay = cy + cl * 0.3;
  put(BASE, (m) => {
    box(m, [x - 0.018, x + 0.018], [ay, ay + 0.035], [rz - 0.018, rz + 0.018], 0.006);
    box(m, [x - 0.01, x + 0.01], [ay + 0.008, ay + 0.027], [rz, -cr], 0.004);
    disc(m, x, 0, cr + 0.01, ay, ay + 0.035, 24);
  });
  put(BASE, (m) => lathe(m, [[0.006, 0], [0.006, 0.03], [0.016, 0.034], [0.016, 0.046], [0, 0.046]], { segments: 14, place: along([x - 0.018, ay + 0.017, rz], [-1, 0, 0]) }));
  put("steel", (m) => lathe(m, [[0, cy], [cr * 0.8, cy], [cr, cy + 0.01], [cr, cy + cl], [cr * 0.7, cy + cl + 0.015], [cr * 0.4, cy + cl + 0.03], [0, cy + cl + 0.03]], { segments: 30, place: moveTo(x, 0, 0) }));
  put(BASE, (m) => disc(m, x, 0, cr * 0.45, cy + cl + 0.03, cy + cl + 0.05, 16));
  put("steel", (m) => lathe(m, [[0, cy - horn - probe], [pr, cy - horn - probe], [pr, cy - horn], [cr * 0.6, cy - horn * 0.5], [cr * 0.7, cy], [0, cy]], { segments: 22, place: moveTo(x, 0, 0) }));
  return [x, cy + cl + 0.05, 0];
}

/** A box generator with its keypad and screen on the front face (VCX 1500 / 2000). */
function boxGenerator(put, { x, w, d, h }) {
  put("#3a3c3e", (m) => box(m, [x - w / 2 + 0.01, x + w / 2 - 0.01], [0, 0.008], [-d / 2 + 0.01, d / 2 - 0.01], 0.02));
  put(CASE, (m) => box(m, [x - w / 2, x + w / 2], [0.008, h], [-d / 2, d / 2], 0.02));
  put(PANEL, (m) => frontPatch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [0.02, h - 0.015], d / 2 + 0.0015));
  put("#9fb98a", (m) => frontPatch(m, [x - 0.07, x + 0.05], [h - 0.045, h - 0.025], d / 2 + 0.002));
  range(x - 0.06, x + 0.06, 4).forEach((kx, i) => range(0.03, h - 0.06, 3).forEach((ky, j) => key(put, kx, ky, d / 2, i === 3 ? ["#2f9d55", "#d23a3a", "#2a6fd0"][j] : "#f1f2f2", 0.007)));
  return [x - w / 2, h * 0.7, -d * 0.2];
}

/** Generator with a sloped front: knob-and-switch (vc50) or keypad with screen. */
function generator(put, { x, w, d, back, front, keypad = true, crease = 0.35 }) {
  const b = wedge(put, { x, z: 0, w, d, back, front, crease, colour: CASE, radius: 0.025, screen: false, foot: "#3a3c3e", footH: 0.008 });
  const c = -d / 2 + d * crease;
  put(PANEL, (m) => b.patch(m, [x - w / 2 + 0.02, x + w / 2 - 0.02], [c + 0.015, d / 2 - 0.015], 0.011));
  if (keypad) {
    put("#9fb98a", (m) => b.patch(m, [x - w * 0.3, x + w * 0.15], [c + 0.025, c + 0.025 + (d / 2 - c) * 0.22], 0.012));
    const tilt = Math.atan((back - front) / (d / 2 - c));
    const normal = [0, Math.cos(tilt), Math.sin(tilt)];
    range(x - w * 0.22, x + w * 0.12, 4).forEach((kx, i) =>
      range(c + (d / 2 - c) * 0.38, d / 2 - 0.035, 4).forEach((kz, j) => {
        const colour = i === 3 ? ["#2a6fd0", "#d23a3a", "#2a6fd0", "#2f9d55"][j] : "#f1f2f2";
        key(put, kx, b.topAt(kz) + 0.008 + 0.002, kz, colour, 0.009, normal);
      })
    );
  } else {
    put("#3a3e42", (m) => b.patch(m, [x - w * 0.3, x + w * 0.3], [c + 0.03, d / 2 - 0.03], 0.012));
    put("#d23a3a", (m) => b.patch(m, [x - w * 0.22, x - w * 0.12], [c + 0.06, c + 0.09], 0.013));
    const kz = c + (d / 2 - c) * 0.55;
    put("#1e2022", (m) => lathe(m, [[0.022, 0], [0.022, 0.016], [0.018, 0.02], [0, 0.021]], { segments: 20, place: b.onPanel(x + w * 0.12, kz, 0.012) }));
  }
  put("#c8362c", (m) => frontPatch(m, [x - w / 2 + 0.03, x - w / 2 + 0.07], [0.02, 0.035], d / 2 + 0.0015));
  return [x - w / 2, back * 0.7, -d * 0.2];
}

function sonicator(put, standSpec, genSpec) {
  const top = stand(put, standSpec);
  const end = genSpec.h ? boxGenerator(put, genSpec) : generator(put, genSpec);
  cable(put, "#1e2022", [top, [top[0] + 0.02, top[1] + 0.12, top[2]], [(top[0] + end[0]) / 2 + 0.05, top[1] + 0.1, -0.1], [end[0] + 0.04, end[1] + 0.05, end[2] - 0.05], [end[0] - 0.005, end[1], end[2]]], 0.004);
}

const BUILDERS = {
  vc50: (put) => sonicator(put, { cr: 0.012, cl: 0.1, cy: 0.36, probe: 0.1, pr: 0.004, horn: 0.06 }, { x: 0.2, w: 0.28, d: 0.3, back: 0.2, front: 0.07, keypad: false }),
  vcx130: (put) => sonicator(put, { cr: 0.012, cl: 0.1, cy: 0.36, probe: 0.1, pr: 0.004, horn: 0.06 }, { x: 0.24, w: 0.34, d: 0.3, back: 0.1, front: 0.045, crease: 0.4 }),
  vcx500: (put) => sonicator(put, { cr: 0.036, cl: 0.14, cy: 0.36, probe: 0.1, pr: 0.008, horn: 0.08, rodH: 0.7 }, { x: 0.24, w: 0.3, d: 0.34, back: 0.3, front: 0.12, crease: 0.45 }),
  vcx750: (put) => sonicator(put, { cr: 0.04, cl: 0.15, cy: 0.38, probe: 0.11, pr: 0.009, horn: 0.09, rodH: 0.74 }, { x: 0.25, w: 0.32, d: 0.36, back: 0.32, front: 0.13, crease: 0.45 }),
  vcx1500: (put) => sonicator(put, { cr: 0.04, cl: 0.17, cy: 0.5, probe: 0.18, pr: 0.014, horn: 0.12, rodH: 0.86 }, { x: 0.3, w: 0.42, d: 0.38, h: 0.15 }),
  vcx2000: (put) => sonicator(put, { cr: 0.045, cl: 0.18, cy: 0.52, probe: 0.2, pr: 0.016, horn: 0.13, rodH: 0.9 }, { x: 0.32, w: 0.42, d: 0.38, h: 0.15 }),
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.vcx500)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
