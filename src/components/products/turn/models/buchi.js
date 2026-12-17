// BÜCHI, drawn from the product photos: the Lyovapor L-210 (grey cabinet
// with its black front panel on a white cart, clear box chamber with
// shelves on top) and L-250 (round clear chamber with shelves), and the
// KjelLine distillation unit (white cabinet, tinted glass door, screen,
// sample tube and receiver inside). No lettering, logos or readings.

import { cabinet, glassBox, painter, range, relief } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS } from "./kit";

const GREY = "#c4c8cc";
const DARK = "#24272a";

/** The white cart with castors, carrying the cabinet. */
function cart(put, w, d, h) {
  put("#f2f3f4", (m) => {
    [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => box(m, [sx * w / 2 - 0.015, sx * w / 2 + 0.015].sort((a, b) => a - b), [0.06, h], [sz * d / 2 - 0.015, sz * d / 2 + 0.015].sort((a, b) => a - b), 0.004)));
    [0.08, h - 0.02].forEach((y) => box(m, [-w / 2 - 0.015, w / 2 + 0.015], [y, y + 0.02], [-d / 2 - 0.015, d / 2 + 0.015], 0.004));
  });
  put(DARK, (m) => [-1, 1].forEach((sx) => [-1, 1].forEach((sz) => disc(m, sx * (w / 2 - 0.01), sz * (d / 2 - 0.01), 0.03, 0, 0.06, 14))));
}

function lyovapor(put, round) {
  cart(put, 0.46, 0.5, 0.34);
  const y0 = 0.34;
  put(GREY, (m) => box(m, [-0.24, 0.24], [y0, y0 + 0.32], [-0.26, 0.26], 0.015));
  put(DARK, (m) => frontPatch(m, [-0.18, 0.18], [y0 + 0.2, y0 + 0.29], 0.2615));
  put("glossBlack", (m) => frontPatch(m, [-0.08, 0.06], [y0 + 0.215, y0 + 0.275], 0.262));
  put("#9aa0a6", (m) => range(y0 + 0.04, y0 + 0.16, 6).forEach((y) => box(m, [0.242, 0.246], [y, y + 0.01], [-0.2, 0.2], 0.002)));
  put("#dfe2e4", (m) => box(m, [-0.24, 0.24], [y0 + 0.32, y0 + 0.36], [-0.26, 0.26], 0.015));
  const top = y0 + 0.36;
  if (round) {
    put({ ...MATERIALS.glass, alpha: 0.2 }, (m) => lathe(m, [[0.16, top], [0.16, top + 0.34]], { segments: 36 }));
    put("#c9ccd0", (m) => range(top + 0.05, top + 0.3, 5).forEach((y) => disc(m, 0, 0, 0.14, y, y + 0.006, 32)));
    put("steel", (m) => [[-0.12, 0], [0.12, 0], [0, -0.12]].forEach(([x, z]) => disc(m, x, z, 0.006, top, top + 0.34, 8)));
    put(DARK, (m) => disc(m, 0, 0, 0.17, top + 0.34, top + 0.36, 36));
  } else {
    put(DARK, (m) => box(m, [-0.2, 0.2], [top, top + 0.02], [-0.18, 0.18], 0.01));
    glassBox(put, [-0.19, 0.19], [top + 0.02, top + 0.36], [-0.17, 0.17], { frame: DARK, posts: DARK, alpha: 0.2 });
    put("#c9ccd0", (m) => range(top + 0.07, top + 0.3, 5).forEach((y) => box(m, [-0.16, 0.16], [y, y + 0.006], [-0.14, 0.14], 0.004)));
    put(DARK, (m) => [-0.2, 0.2].forEach((x) => box(m, [x - 0.012, x + 0.012], [top + 0.12, top + 0.2], [0.14, 0.17], 0.004)));
  }
}

function kjel(put) {
  const c = cabinet(put, { w: 0.4, d: 0.48, h: 0.84, body: "#f2f3f4", radius: 0.02, plinth: { colour: "#d9dcdf", h: 0.06 } });
  put("#e3e6e8", (m) => frontPatch(m, [-0.18, 0.18], [0.08, 0.82], c.front + 0.0015));
  put("#2c3236", (m) => frontPatch(m, [-0.17, 0.17], [0.1, 0.8], c.front - 0.05));
  relief(put, "glass", [[0, 0], [0.05, 0], [0.06, 0.03], [0.04, 0.12], [0.015, 0.16], [0.015, 0.24]], -0.06, 0.12, c.front - 0.045, 0.02, 16);
  relief(put, { ...MATERIALS.glass, color: [0.7, 0.85, 0.6], alpha: 0.5 }, [[0, 0], [0.045, 0], [0.045, 0.02], [0, 0.02]], -0.06, 0.12, c.front - 0.04, 0.02, 16);
  relief(put, "glass", [[0, 0], [0.02, 0], [0.02, 0.3], [0, 0.3]], 0.05, 0.4, c.front - 0.045, 0.012, 12);
  put("steel", (m) => box(m, [-0.15, -0.08], [0.1, 0.11], [c.front - 0.1, c.front - 0.03], 0.004));
  put({ ...MATERIALS.glass, color: [0.6, 0.8, 0.7], alpha: 0.28 }, (m) => box(m, [-0.19, 0.19], [0.08, 0.82], [c.front, c.front + 0.012], 0.006));
  put(DARK, (m) => box(m, [0.02, 0.17], [0.58, 0.76], [c.front + 0.012, c.front + 0.03], 0.01));
  put("glossBlack", (m) => frontPatch(m, [0.035, 0.155], [0.6, 0.74], c.front + 0.0305));
  put("#2f9d55", (m) => lathe(m, [[0.027, 0], [0.027, 0.004], [0.02, 0.004]], { segments: 22, place: along([0.1, 0.52, c.front + 0.012], [0, 0, 1]) }));
  put("#c9ccd0", (m) => lathe(m, [[0.02, 0], [0.02, 0.012], [0, 0.014]], { segments: 18, place: along([0.1, 0.52, c.front + 0.012], [0, 0, 1]) }));
}

const BUILDERS = { kjel, l210: (put) => lyovapor(put, false), l250: (put) => lyovapor(put, true) };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.l210)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
