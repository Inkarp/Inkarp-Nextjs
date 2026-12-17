// Hohsen battery equipment, drawn from the product photos: the automatic
// coin cell crimper (cream housing, open press bay, green and red
// buttons), the manual crimper (steel body on its plate, lever with red
// knobs) and the mixing machine (head with screen over its steel vessel).
// No lettering, logos or readings.

import { cabinet, cable, painter } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, moveTo, rod } from "./kit";

const CREAM = "#e7e4da";
const STEEL = "steel";
const DARK = "#2a2c2f";

function automatic(put) {
  const c = cabinet(put, { w: 0.36, d: 0.42, h: 0.5, body: CREAM, radius: 0.012 });
  put("#2e3134", (m) => frontPatch(m, [-0.16, 0.16], [0.02, 0.3], c.front + 0.0015));
  put("#6c7176", (m) => box(m, [-0.16, -0.12], [0.02, 0.3], [c.front - 0.2, c.front + 0.003], 0.004));
  put(STEEL, (m) => disc(m, 0, c.front - 0.12, 0.05, 0.02, 0.07, 30));
  put(STEEL, (m) => disc(m, 0, c.front - 0.12, 0.03, 0.18, 0.3, 24));
  put("#c9ccd0", (m) => box(m, [-0.14, -0.06], [0.12, 0.18], [c.front - 0.18, c.front - 0.06], 0.008));
  put(DARK, (m) => box(m, [0.06, 0.14], [0.1, 0.16], [c.front - 0.16, c.front - 0.06], 0.008));
  [[-0.06, "#2f9d55"], [0.06, "#d23a2a"]].forEach(([x, col]) => put(col, (m) => lathe(m, [[0.025, 0], [0.025, 0.012], [0.02, 0.016], [0, 0.017]], { segments: 22, place: along([x, 0.42, c.front], [0, 0, 1]) })));
  put(DARK, (m) => box(m, [-0.15, -0.11], [0.43, 0.47], [c.front, c.front + 0.01], 0.004));
}

function manual(put) {
  put(STEEL, (m) => box(m, [-0.18, 0.18], [0, 0.02], [-0.16, 0.16], 0.01));
  put("#c9ccd0", (m) => box(m, [-0.12, 0.12], [0.02, 0.22], [-0.12, 0.02], 0.01));
  put("#c9ccd0", (m) => [-0.12, 0.08].forEach((x) => box(m, [x, x + 0.04], [0.02, 0.22], [0.02, 0.1], 0.006)));
  put("#2e3134", (m) => frontPatch(m, [-0.08, 0.08], [0.03, 0.2], 0.0215));
  put(STEEL, (m) => disc(m, 0, 0.06, 0.035, 0.02, 0.05, 26));
  put(STEEL, (m) => disc(m, 0, 0.06, 0.02, 0.12, 0.2, 20));
  put(STEEL, (m) => lathe(m, [[0, 0], [0.03, 0], [0.03, 0.04], [0, 0.04]], { segments: 24, place: along([0.12, 0.15, -0.04], [1, 0, 0]) }));
  put(STEEL, (m) => rod(m, [0.17, 0.15, -0.04], [0.2, 0.36, 0.04], 0.01, 12));
  put(STEEL, (m) => rod(m, [0.17, 0.15, -0.04], [0.22, 0.02, 0.06], 0.01, 12));
  put("#d23a2a", (m) => {
    disc(m, 0.2, 0.04, 0.025, 0.335, 0.385, 20);
    disc(m, 0.22, 0.06, 0.025, 0.0, 0.045, 20);
  });
}

function mixer(put) {
  put(STEEL, (m) => box(m, [-0.14, 0.14], [0, 0.03], [-0.14, 0.14], 0.01));
  put(STEEL, (m) => box(m, [0.05, 0.12], [0.03, 0.62], [-0.12, -0.02], 0.01));
  const at = [-0.02, -0.03];
  put("#eceeef", (m) => box(m, [-0.12, 0.13], [0.48, 0.66], [at[1] - 0.1, at[1] + 0.12], 0.02));
  put(DARK, (m) => box(m, [-0.08, 0.04], [0.56, 0.64], [at[1] + 0.12, at[1] + 0.13], 0.006));
  put("glossBlack", (m) => frontPatch(m, [-0.07, 0.03], [0.57, 0.63], at[1] + 0.1305));
  put("#d23a2a", (m) => frontPatch(m, [-0.1, 0.11], [0.5, 0.51], at[1] + 0.1215));
  put(STEEL, (m) => lathe(m, [[0, 0.12], [0.06, 0.12], [0.065, 0.14], [0.065, 0.3], [0.07, 0.3], [0.07, 0.32], [0, 0.32]], { segments: 30, place: moveTo(at[0], 0, at[1] + 0.04) }));
  put(STEEL, (m) => disc(m, at[0], at[1] + 0.04, 0.025, 0.32, 0.48, 18));
  put(STEEL, (m) => disc(m, at[0], at[1] + 0.04, 0.05, 0.03, 0.12, 24));
  cable(put, "#9aa0a6", [[at[0] - 0.06, 0.4, at[1] + 0.04], [-0.16, 0.36, 0.06], [-0.18, 0.28, 0.08], [-0.1, 0.22, 0.06]], 0.006);
  put(STEEL, (m) => lathe(m, [[0.012, 0], [0.012, 0.08]], { segments: 12, place: along([at[0] + 0.06, 0.24, at[1] + 0.04], [1, 0, 0.3]) }));
}

const BUILDERS = { automatic, manual, mixer };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.automatic)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
