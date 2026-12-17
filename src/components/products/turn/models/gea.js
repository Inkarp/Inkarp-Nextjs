// GEA homogenizers, drawn from the product photos: the PandaPLUS table-top
// (rounded white housing, orange band, hopper and lever), the XStream lab
// homogenizer (housing with screen, stop button and cell alcove), the
// pilot-plant unit on its skid frame, the plug-and-play pharma skids, and
// a row of Ariete machines. No lettering, logos or readings.

import { cabinet, cable, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo } from "./kit";

const WHITE = "#f1f2f3";
const ORANGE = "#ec7a1c";
const STEEL = "steel";
const DARK = "#2a2c2f";

function hopper(put, x, y, z, r = 0.06, h = 0.1) {
  put(STEEL, (m) => lathe(m, [[0.015, y], [0.015, y + 0.03], [r, y + h], [r, y + h + 0.01], [r * 0.94, y + h + 0.01], [0.012, y + 0.03]], { segments: 32, place: moveTo(x, 0, z) }));
}

function stopButton(put, x, y, z) {
  put("#f2c230", (m) => lathe(m, [[0.03, 0], [0.03, 0.006], [0, 0.006]], { segments: 22, place: along([x, y, z], [0, 0, 1]) }));
  put("#d2232a", (m) => lathe(m, [[0.018, 0.006], [0.018, 0.024], [0.012, 0.03], [0, 0.031]], { segments: 22, place: along([x, y, z], [0, 0, 1]) }));
}

function panda(put) {
  put(DARK, (m) => box(m, [-0.24, 0.24], [0, 0.03], [-0.16, 0.16], 0.04));
  put(WHITE, (m) => box(m, [-0.26, 0.26], [0.03, 0.3], [-0.17, 0.17], 0.12));
  put(ORANGE, (m) => box(m, [-0.262, 0.262], [0.12, 0.155], [-0.172, 0.172], 0.12));
  put(WHITE, (m) => box(m, [-0.24, 0.24], [0.3, 0.32], [-0.15, 0.15], 0.11));
  put(STEEL, (m) => box(m, [-0.16, -0.04], [0.2, 0.3], [0.08, 0.2], 0.02));
  hopper(put, -0.1, 0.3, 0.14, 0.055, 0.12);
  put(DARK, (m) => disc(m, 0.1, 0.0, 0.03, 0.32, 0.36, 18));
  put(DARK, (m) => box(m, [0.02, 0.18], [0.36, 0.38], [-0.012, 0.012], 0.01));
  put(DARK, (m) => [0.02, 0.18].forEach((x) => disc(m, x, 0, 0.018, 0.355, 0.395, 14)));
  put(ORANGE, (m) => frontPatch(m, [-0.24, -0.16], [0.18, 0.26], 0.1715));
  stopButton(put, -0.2, 0.08, 0.17);
}

function xstream(put) {
  const c = cabinet(put, { w: 0.62, d: 0.46, h: 0.36, body: WHITE, radius: 0.04, legs: { h: 0.02, colour: DARK, inset: 0.05 } });
  put(WHITE, (m) => box(m, [-0.3, 0.3], [c.top - 0.01, c.top + 0.05], [-0.22, 0.12], 0.08));
  put("#d9dcdf", (m) => frontPatch(m, [-0.29, -0.13], [0.06, 0.34], c.front + 0.0015));
  put("glossBlack", (m) => frontPatch(m, [-0.27, -0.15], [0.25, 0.32], c.front + 0.002));
  stopButton(put, -0.21, 0.13, c.front);
  put("#3a3e42", (m) => frontPatch(m, [0.1, 0.27], [0.08, 0.3], c.front + 0.0015));
  put(STEEL, (m) => lathe(m, [[0, 0.12], [0.035, 0.12], [0.035, 0.26], [0.042, 0.27], [0.042, 0.29], [0, 0.29]], { segments: 28, place: moveTo(0.19, 0, c.front - 0.02) }));
  put(STEEL, (m) => lathe(m, [[0.006, 0], [0.006, 0.05]], { segments: 10, place: along([0.0, 0.14, c.front], [0, -0.6, 1]) }));
}

function skid(put, x, z, { w = 0.5, d = 0.42, frame = 0.5, cab = 0.42 } = {}) {
  put(STEEL, (m) => {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(m, [x + sx * w / 2 - 0.015, x + sx * w / 2 + 0.015].sort((a, b) => a - b), [0.08, frame], [z + sz * d / 2 - 0.015, z + sz * d / 2 + 0.015].sort((a, b) => a - b), 0.004)));
    [0.1, frame - 0.02].forEach((y) => box(m, [x - w / 2 - 0.015, x + w / 2 + 0.015], [y, y + 0.025], [z - d / 2 - 0.015, z + d / 2 + 0.015], 0.004));
  });
  put(ORANGE, (m) => [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => lathe(m, [[0.035, 0], [0.035, 0.03]], { segments: 16, place: along([x + sx * (w / 2 - 0.01) - 0.015, 0.035, z + sz * (d / 2 - 0.01)], [1, 0, 0]) }))));
  put(DARK, (m) => [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(m, [x + sx * (w / 2 - 0.01) - 0.02, x + sx * (w / 2 - 0.01) + 0.02], [0.05, 0.08], [z + sz * (d / 2 - 0.01) - 0.02, z + sz * (d / 2 - 0.01) + 0.02], 0.004))));
  const c = cabinet(put, { w: w * 0.8, d: d * 0.7, h: cab, at: [x, z - d * 0.1], body: "#d9dcdf", radius: 0.008 });
  put(DARK, (m) => box(m, [x - 0.1, x + 0.1], [frame + cab * 0.55, frame + cab * 0.85], [c.front - 0.0, c.front + 0.01], 0.006));
  put("glossBlack", (m) => frontPatch(m, [x - 0.09, x + 0.09], [frame + cab * 0.57, frame + cab * 0.83], c.front + 0.0105));
  put("#e9ebec", (m) => box(m, [x - w * 0.3, x + w * 0.1], [0.14, 0.32], [z - d * 0.3, z + d * 0.2], 0.01));
  put(STEEL, (m) => disc(m, x + w * 0.25, z, 0.05, 0.14, 0.4, 20));
  cable(put, "#cfd3d6", [[x - w * 0.1, 0.32, z], [x, 0.42, z + d * 0.2], [x + w * 0.2, 0.36, z + d * 0.15], [x + w * 0.25, 0.4, z]], 0.008);
}

function pharmaSkid(put) {
  skid(put, -0.32, 0, { w: 0.56, d: 0.46, frame: 0.52, cab: 0.5 });
  skid(put, 0.36, 0.05, { w: 0.5, d: 0.42, frame: 0.42, cab: 0.4 });
}

function arieteUnit(put, x, w, h) {
  const d = 0.32;
  put(DARK, (m) => box(m, [x - w / 2, x + w / 2], [0, 0.03], [-d / 2, d / 2], 0.01));
  put("#c4c8cc", (m) => box(m, [x - w / 2, x + w / 2], [0.03, h], [-d / 2, d / 2], 0.015));
  put(ORANGE, (m) => box(m, [x - w / 2 - 0.002, x + w / 2 + 0.002], [h - 0.04, h - 0.02], [-d / 2 - 0.002, d / 2 + 0.002], 0.015));
  put("#e6e8ea", (m) => box(m, [x - w / 2, x + w / 2], [h - 0.02, h + 0.01], [-d / 2, d / 2], 0.015));
  put(STEEL, (m) => box(m, [x + w / 2, x + w / 2 + 0.12], [0.12, h * 0.75], [-0.08, 0.08], 0.01));
  put(STEEL, (m) => range(0.16, h * 0.68, 3).forEach((y) => lathe(m, [[0.02, 0], [0.02, 0.03], [0, 0.03]], { segments: 14, place: along([x + w / 2 + 0.06, y, 0.08], [0, 0, 1]) })));
}

function ariete(put) {
  arieteUnit(put, -0.62, 0.42, 0.42);
  arieteUnit(put, -0.04, 0.5, 0.48);
  arieteUnit(put, 0.56, 0.4, 0.38);
}

function pilot(put) {
  put(STEEL, (m) => {
    [-0.18, 0.18].forEach((x) => box(m, [x - 0.06, x + 0.06], [0.06, 0.1], [-0.24, 0.36], 0.01));
    box(m, [-0.24, 0.24], [0.06, 0.1], [-0.24, -0.16], 0.01);
  });
  put("#d23a2a", (m) => [[-0.18, -0.2], [0.18, -0.2], [-0.18, 0.32], [0.18, 0.32]].forEach(([x, z]) => lathe(m, [[0.03, 0], [0.03, 0.025]], { segments: 16, place: along([x - 0.012, 0.03, z], [1, 0, 0]) })));
  put("#cfd3d6", (m) => box(m, [-0.23, 0.23], [0.1, 0.66], [-0.25, 0.15], 0.012));
  put(ORANGE, (m) => box(m, [-0.08, 0.16], [0.56, 0.66], [0.15, 0.17], 0.006));
  put("#e6e8ea", (m) => box(m, [-0.07, 0.15], [0.57, 0.65], [0.17, 0.172], 0.004));
  [[-0.04, 0.62, "#d23a2a"], [0.02, 0.62, DARK], [0.08, 0.62, DARK], [0.02, 0.59, "#2f9d55"]].forEach(([x, y, col]) => put(col, (m) => lathe(m, [[0.01, 0], [0.01, 0.008], [0, 0.009]], { segments: 12, place: along([x, y, 0.172], [0, 0, 1]) })));
  put(STEEL, (m) => box(m, [0.02, 0.18], [0.16, 0.42], [0.15, 0.3], 0.008));
  put("#b9bec2", (m) => range(0.05, 0.15, 3).forEach((x) => box(m, [x - 0.018, x + 0.018], [0.18, 0.24], [0.3, 0.32], 0.004)));
  put(STEEL, (m) => lathe(m, [[0.03, 0], [0.03, 0.01], [0.026, 0.012]], { segments: 26, place: along([0.12, 0.48, 0.2], [0, 0, 1]) }));
  put("#f6f6f4", (m) => lathe(m, [[0.026, 0.009], [0, 0.009]], { segments: 26, place: along([0.12, 0.48, 0.2], [0, 0, 1]) }));
  put(STEEL, (m) => disc(m, 0.12, 0.2, 0.006, 0.42, 0.48, 10));
  put(DARK, (m) => box(m, [0.18, 0.34], [0.36, 0.38], [0.22, 0.24], 0.008));
  put(STEEL, (m) => disc(m, -0.16, 0.25, 0.012, 0.1, 0.28, 12));
  hopper(put, -0.16, 0.28, 0.25, 0.07, 0.14);
  cable(put, "#d9dcdf", [[-0.16, 0.3, 0.25], [-0.08, 0.22, 0.28], [0.0, 0.2, 0.26], [0.02, 0.22, 0.22]], 0.012);
}

const BUILDERS = { ariete, panda, pharmaSkid, pilot, xstream };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.panda)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
