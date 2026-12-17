// Thermo Scientific HAAKE viscometers, drawn from the product photos: the
// falling ball viscometer (base plate, inclined column, glass tube in its
// steel caps) and the rotational viscometer on its stand rod (curved
// housing with screen, spindle). Balls, beakers and samples are left out.
// No lettering, logos or readings.

import { painter } from "./archetypes";
import { box, collector, describe, disc, frontPatch, lathe, MATERIALS, placed, pose } from "./kit";

const DARK = "#2e3134";

function fallingBall(put) {
  put("#c9ccd0", (m) => box(m, [-0.16, 0.16], [0.02, 0.05], [-0.14, 0.14], 0.02));
  put(DARK, (m) => [[-0.13, -0.11], [0.13, -0.11], [-0.13, 0.11], [0.13, 0.11]].forEach(([x, z]) => disc(m, x, z, 0.018, 0, 0.02, 14)));
  put("#5a2d6e", (m) => frontPatch(m, [-0.08, 0.08], [0.028, 0.042], 0.1405));
  const tilt = pose({ x: 0.0, y: 0.05, z: -0.06, tiltX: -0.17 });
  put("#d9dcdf", (m) => placed(m, tilt, (mm) => box(mm, [-0.035, 0.035], [0, 0.42], [-0.04, 0.0], 0.01)));
  const tube = pose({ x: 0.0, y: 0.1, z: 0.02, tiltX: -0.17 });
  put("steel", (m) => placed(m, tube, (mm) => lathe(mm, [[0, 0], [0.065, 0], [0.065, 0.05], [0, 0.05]], { segments: 36 })));
  put({ ...MATERIALS.glass, alpha: 0.25 }, (m) => placed(m, tube, (mm) => lathe(mm, [[0.055, 0.05], [0.055, 0.34]], { segments: 36 })));
  put({ ...MATERIALS.glass, color: [0.55, 0.85, 0.8], alpha: 0.35 }, (m) => placed(m, tube, (mm) => lathe(mm, [[0.02, 0.05], [0.02, 0.34]], { segments: 18 })));
  put("steel", (m) => placed(m, tube, (mm) => lathe(mm, [[0, 0.34], [0.065, 0.34], [0.065, 0.38], [0.04, 0.39], [0, 0.39]], { segments: 36 })));
  put("steel", (m) => placed(m, tube, (mm) => [-1, 1].forEach((s) => box(mm, [s * 0.06 - 0.006, s * 0.06 + 0.006].sort((a, b) => a - b), [0.05, 0.34], [-0.006, 0.006], 0.003))));
}

function rotational(put) {
  put("#c9ccd0", (m) => box(m, [-0.13, 0.13], [0, 0.015], [-0.14, 0.14], 0.03));
  put("steel", (m) => disc(m, -0.08, -0.1, 0.009, 0.015, 0.78, 14));
  put(DARK, (m) => box(m, [-0.1, -0.05], [0.44, 0.48], [-0.12, -0.07], 0.008));
  const y = 0.36;
  put(DARK, (m) => box(m, [-0.06, 0.06], [y, y + 0.03], [-0.1, 0.06], 0.015));
  put(DARK, (m) => box(m, [-0.06, 0.06], [y + 0.02, y + 0.18], [-0.12, -0.05], 0.02));
  put(DARK, (m) => placed(m, pose({ y: y + 0.17, z: -0.09, tiltX: 0.25 }), (mm) => box(mm, [-0.065, 0.065], [0, 0.03], [0, 0.16], 0.015)));
  put("#3a3e42", (m) => placed(m, pose({ y: y + 0.2, z: -0.09, tiltX: 0.25 }), (mm) => box(mm, [-0.055, 0.055], [0, 0.07], [0.01, 0.03], 0.008)));
  put("glossBlack", (m) => placed(m, pose({ y: y + 0.2, z: -0.09, tiltX: 0.25 }), (mm) => frontPatch(mm, [-0.045, 0.045], [0.01, 0.06], 0.0305)));
  put("#c9ccd0", (m) => disc(m, 0, 0.02, 0.016, y - 0.03, y, 16));
  put("steel", (m) => disc(m, 0, 0.02, 0.003, y - 0.17, y - 0.03, 8));
  put("steel", (m) => lathe(m, [[0, y - 0.21], [0.016, y - 0.2], [0.016, y - 0.17], [0.003, y - 0.165]], { segments: 18, place: (p, n) => [[p[0], p[1], p[2] + 0.02], n] }));
}

const BUILDERS = { fallingBall, rotational };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.rotational)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
