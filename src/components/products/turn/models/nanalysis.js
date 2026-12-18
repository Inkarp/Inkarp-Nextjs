// Nanalysis benchtop NMR, drawn from the product photos: the 60 and 100
// MHz spectrometers and the 60Teach (a housing that rises from a sloping
// touchscreen front to a sample port on top, with its green light ring),
// and the Autosample-60 with its tube carousel and tall hood. NMReady-CONNECT
// is the light grey spectrometer in its connection diagram; Experiment
// Designer and Remote Access are screens (software.js). No lettering, logos
// or readings.

import { painter, range, topPatch, wedge } from "./archetypes";
import { along, box, collector, describe, disc, frontPatch, lathe, MATERIALS, moveTo, torus } from "./kit";

const SILVER = "#d5d8db";
const GREEN = { color: [0.35, 0.86, 0.35], shine: 90, spec: 0.6 };

/** The spectrometer housing: body, light top, sloping touchscreen, sample port with its light ring. */
function spectrometer(put, { w, d, back, body, top = SILVER, bezel = "#c6cacd", port = -0.12, glow = "ring" }) {
  const b = wedge(put, { x: 0, z: 0, w, d, back, front: back * 0.3, crease: 0.42, colour: body, radius: 0.06, screen: false, foot: "#2a2c2f", footH: 0.012 });
  const lift = 0.012;
  const c = -d / 2 + d * 0.42;
  put(top, (m) => topPatch(m, [-w / 2 + 0.03, w / 2 - 0.03], [-d / 2 + 0.03, c], back + lift + 0.002));
  put(bezel, (m) => b.patch(m, [-w / 2 + 0.03, w / 2 - 0.03], [c + 0.02, d / 2 - 0.02], lift + 0.003));
  put("glossBlack", (m) => b.patch(m, [-w / 2 + 0.05, w / 2 - 0.05], [c + 0.035, d / 2 - 0.035], lift + 0.004));
  put("#2b2e31", (m) => frontPatch(m, [-w / 2 + 0.06, w / 2 - 0.06], [lift + 0.012, lift + back * 0.3 - 0.02], d / 2 + 0.0015));
  put("#8d949a", (m) => range(-0.05, 0.05, 3).forEach((x) => lathe(m, [[0.008, 0], [0.008, 0.004], [0, 0.004]], { segments: 12, place: along([x, lift + 0.035, d / 2], [0, 0, 1]) })));
  const y = back + lift;
  put("#9ea4a9", (m) => disc(m, 0, port, 0.07, y, y + 0.014, 40));
  put("#3a3e42", (m) => disc(m, 0, port, 0.03, y + 0.014, y + 0.016, 24));
  if (glow === "ring") put(GREEN, (m) => torus(m, 0.07, 0.006, { segments: 40, sides: 8, place: moveTo(0, y + 0.012, port) }));
  else put(GREEN, (m) => box(m, [w / 2 - 0.1, w / 2 - 0.03], [y - 0.004, y + 0.002], [c - 0.05, c - 0.01], 0.004));
}

function autosample(put) {
  spectrometer(put, { w: 0.3, d: 0.4, back: 0.2, body: "#4b4f55", port: -0.07, glow: "none" });
  const y = 0.212;
  put("#8a9096", (m) => disc(m, 0, -0.05, 0.08, y, y + 0.02, 40));
  put("steel", (m) => range(0, Math.PI * 2, 21).slice(0, 20).forEach((a) => disc(m, Math.cos(a) * 0.062, -0.05 + Math.sin(a) * 0.062, 0.008, y + 0.02, y + 0.17, 10)));
  put("#c7ccd0", (m) => disc(m, 0, -0.05, 0.05, y + 0.02, y + 0.16, 30));
  put(GREEN, (m) => torus(m, 0.07, 0.006, { segments: 40, sides: 8, place: moveTo(0, y + 0.17, -0.05) }));
  put("#7c8288", (m) => lathe(m, [[0, y], [0.085, y], [0.085, y + 0.4], [0.075, y + 0.44], [0.045, y + 0.47], [0, y + 0.48]], { segments: 40, place: moveTo(0.02, 0, -0.17) }));
  put({ ...MATERIALS.glass, alpha: 0.25 }, (m) => lathe(m, [[0.09, y + 0.2], [0.09, y + 0.4]], { segments: 30, from: 0.2, to: 2.2, place: moveTo(0.02, 0, -0.17) }));
}

const BUILDERS = {
  nmr60: (put) => spectrometer(put, { w: 0.42, d: 0.48, back: 0.3, body: "#55595e", glow: "edge" }),
  nmr100: (put) => spectrometer(put, { w: 0.5, d: 0.56, back: 0.36, body: "#4a4e53", glow: "edge" }),
  teach: (put) => spectrometer(put, { w: 0.42, d: 0.5, back: 0.32, body: "#3f4a63" }),
  connect: (put) => spectrometer(put, { w: 0.42, d: 0.48, back: 0.3, body: "#e2e4e6", top: "#c8ccd0", bezel: "#b4b9be", glow: "edge" }),
  autosample,
};

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.nmr60)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
