// Single products from four principals, drawn from their product photos:
// the SBT BactoBox (white housing, oval sample door, screen and four
// buttons), the Robot-Coupe Blixer 2 (motor base with three buttons, steel
// bowl, clear lid and handle), the LUMICKS C-Trap (instrument on its
// optical table frame) and the NenoVision LiteScope (anodised AFM head
// block with its scanner). No lettering, logos or readings.

import { cabinet, painter, range } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo } from "./kit";

const DARK = "#1f2124";

function bactobox(put) {
  const c = cabinet(put, { w: 0.5, d: 0.36, h: 0.3, body: "#f2f3f4", radius: 0.05, legs: { h: 0.008, colour: "#c9ccd0", inset: 0.05 } });
  put("#e3e5e8", (m) => box(m, [-0.19, -0.07], [0.05, 0.27], [c.front - 0.01, c.front + 0.014], 0.06));
  put("#f6f7f8", (m) => box(m, [-0.17, -0.09], [0.08, 0.24], [c.front, c.front + 0.02], 0.04));
  put(DARK, (m) => box(m, [-0.02, 0.21], [0.12, 0.28], [c.front - 0.005, c.front + 0.008], 0.012));
  put("glossBlack", (m) => frontPatch(m, [0.0, 0.19], [0.135, 0.265], c.front + 0.0085));
  range(0.0, 0.18, 4).forEach((x, i) => put(i === 0 ? "#b9a6e0" : "#d6d8dc", (m) => lathe(m, [[0.016, 0], [0.016, 0.006], [0, 0.008]], { segments: 18, place: along([x, 0.075, c.front], [0, 0, 1]) })));
}

function blixer(put) {
  put("#9da3a9", (m) => box(m, [-0.11, 0.11], [0, 0.2], [-0.1, 0.1], 0.03));
  put("#3a3e42", (m) => frontPatch(m, [-0.07, 0.07], [0.07, 0.12], 0.1015));
  [[-0.04, DARK], [0, "#2f9d55"], [0.04, "#d23a2a"]].forEach(([x, col]) => put(col, (m) => lathe(m, [[0.013, 0], [0.013, 0.006], [0, 0.007]], { segments: 16, place: along([x, 0.095, 0.102], [0, 0, 1]) })));
  put("steel", (m) => lathe(m, [[0, 0.2], [0.1, 0.2], [0.105, 0.22], [0.105, 0.36], [0.11, 0.37], [0.1, 0.37], [0.1, 0.21]], { segments: 40 }));
  put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => lathe(m, [[0.112, 0.37], [0.112, 0.4], [0.09, 0.43], [0.04, 0.44], [0.04, 0.46]], { segments: 36 }));
  put("#c9ccd0", (m) => lathe(m, [[0.04, 0.44], [0.04, 0.48], [0.035, 0.5], [0, 0.5]], { segments: 24 }));
  put("#3a3e42", (m) => box(m, [-0.012, 0.012], [0.42, 0.5], [-0.06, 0.06], 0.006));
  put(DARK, (m) => box(m, [0.1, 0.13], [0.22, 0.35], [-0.015, 0.015], 0.01));
  put(DARK, (m) => [0.23, 0.34].forEach((y) => box(m, [0.095, 0.13], [y, y + 0.02], [-0.012, 0.012], 0.006)));
}

function ctrap(put) {
  put(DARK, (m) => {
    [-0.4, 0.4].forEach((x) => [-0.24, 0.24].forEach((z) => box(m, [x - 0.03, x + 0.03], [0.04, 0.56], [z - 0.03, z + 0.03], 0.006)));
    box(m, [-0.44, 0.44], [0.12, 0.16], [-0.28, 0.28], 0.008);
  });
  put("#3a3c3e", (m) => [-0.4, 0.4].forEach((x) => [-0.24, 0.24].forEach((z) => disc(m, x, z, 0.04, 0, 0.04, 14))));
  put("#2b2d30", (m) => box(m, [-0.46, 0.46], [0.56, 0.62], [-0.3, 0.3], 0.01));
  put("#c9ccd0", (m) => range(-0.42, 0.42, 9).forEach((x) => range(-0.26, 0.26, 6).forEach((z) => disc(m, x, z, 0.004, 0.62, 0.621, 6))));
  put("#26282b", (m) => box(m, [-0.3, 0.34], [0.62, 0.86], [-0.22, 0.14], 0.02));
  put("#2f8fd6", (m) => [0.7, 0.8].forEach((y) => box(m, [-0.301, 0.341], [y, y + 0.006], [-0.221, 0.141], 0.02)));
  put("#26282b", (m) => box(m, [-0.42, -0.3], [0.62, 1.02], [-0.18, 0.06], 0.012));
  put("#3a3c3e", (m) => box(m, [-0.44, -0.28], [1.0, 1.04], [-0.2, 0.08], 0.01));
  put("#2b2d30", (m) => lathe(m, [[0.04, 0], [0.04, 0.12], [0, 0.12]], { segments: 20, place: moveTo(0.1, 0.5, 0.0) }));
}

function litescope(put) {
  const BODY = { color: [0.66, 0.74, 0.84], shine: 60, spec: 0.5 };
  put(BODY, (m) => box(m, [-0.26, 0.26], [0, 0.06], [-0.18, 0.18], 0.012));
  put(BODY, (m) => box(m, [-0.2, 0.2], [0.06, 0.1], [-0.14, 0.14], 0.01));
  put({ ...BODY, color: [0.55, 0.63, 0.73] }, (m) => box(m, [-0.02, 0.02], [0, 0.101], [-0.141, 0.141], 0.002));
  put("#5c6670", (m) => [[-0.22, -0.15], [0.22, -0.15], [-0.22, 0.15], [0.22, 0.15]].forEach(([x, z]) => disc(m, x, z, 0.012, 0.06, 0.062, 14)));
  put("steel", (m) => box(m, [-0.09, 0.07], [0.1, 0.13], [-0.06, 0.06], 0.008));
  put("#9aa3ad", (m) => box(m, [-0.06, 0.04], [0.13, 0.16], [-0.04, 0.04], 0.006));
  put(DARK, (m) => [-0.05, 0.03].forEach((x) => disc(m, x, 0.0, 0.006, 0.16, 0.17, 10)));
  put("#5c6670", (m) => range(-0.16, 0.16, 5).forEach((x) => disc(m, x, 0.12, 0.008, 0.1, 0.102, 12)));
}

const BUILDERS = { bactobox, blixer, ctrap, litescope };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.bactobox)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
