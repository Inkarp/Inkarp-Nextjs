// Hitachi NEXTA and TMA thermal analysers, drawn from the product photos:
// the DSC (cream body under a navy cover, front control panel), the STA
// (long body, furnace bay and navy cover), the DMA200 (navy column with
// its furnace) and the TMA7100 / 7300 (white furnace housing over the
// glazed sample bay, navy side wings). No lettering, logos or readings.

import { cabinet, painter } from "./archetypes";
import { along, box, collector, describe, frontPatch, lathe } from "./kit";

const CREAM = "#ecebe4";
const NAVY = "#24375f";
const DARK = "#2a2c2f";

function keys(put, list, z) {
  list.forEach(([x, y]) => put("#d8dadc", (m) => lathe(m, [[0.009, 0], [0.009, 0.004], [0, 0.005]], { segments: 12, place: along([x, y, z], [0, 0, 1]) })));
}

function dsc(put) {
  const c = cabinet(put, { w: 0.52, d: 0.5, h: 0.28, body: CREAM, radius: 0.05, plinth: { colour: NAVY, h: 0.03 } });
  put(NAVY, (m) => box(m, [-0.25, 0.25], [c.top - 0.02, c.top + 0.06], [-0.24, 0.15], 0.06));
  put("#d6d4cb", (m) => box(m, [-0.2, 0.0], [0.12, 0.22], [c.front - 0.01, c.front + 0.012], 0.03));
  put("glossBlack", (m) => frontPatch(m, [-0.17, -0.07], [0.15, 0.2], c.front + 0.0125));
  keys(put, [[-0.03, 0.19], [-0.03, 0.16], [-0.03, 0.13]], c.front + 0.012);
  put(NAVY, (m) => frontPatch(m, [0.12, 0.2], [0.05, 0.07], c.front + 0.0015));
}

function sta(put) {
  const c = cabinet(put, { w: 0.76, d: 0.46, h: 0.28, body: CREAM, radius: 0.02, plinth: { colour: NAVY, h: 0.04 } });
  put(NAVY, (m) => box(m, [-0.38, 0.38], [c.top - 0.01, c.top + 0.05], [-0.23, 0.0], 0.02));
  put("#3a3e42", (m) => frontPatch(m, [-0.06, 0.12], [0.06, 0.25], c.front + 0.0015));
  put("steel", (m) => lathe(m, [[0.04, 0], [0.04, 0.3]], { segments: 24, place: along([-0.1, 0.16, c.front - 0.04], [1, 0, 0]) }));
  put("#dcdad2", (m) => box(m, [-0.37, -0.08], [0.05, 0.27], [c.front - 0.01, c.front + 0.012], 0.01));
  put("#dcdad2", (m) => box(m, [0.14, 0.37], [0.05, 0.27], [c.front - 0.01, c.front + 0.03], 0.02));
  put("glossBlack", (m) => frontPatch(m, [0.17, 0.27], [0.16, 0.22], c.front + 0.0305));
  keys(put, [[0.31, 0.21], [0.31, 0.18], [0.31, 0.15]], c.front + 0.03);
}

function dma(put) {
  put("#b9bec2", (m) => box(m, [-0.16, 0.18], [0, 0.03], [-0.2, 0.2], 0.01));
  const c = cabinet(put, { w: 0.24, d: 0.3, h: 0.62, at: [0.0, -0.04], body: NAVY, radius: 0.02 });
  put("#e6e8ea", (m) => box(m, [-0.1, 0.1], [0.36, 0.6], [c.front - 0.01, c.front + 0.02], 0.012));
  put("glossBlack", (m) => frontPatch(m, [-0.07, 0.03], [0.5, 0.57], c.front + 0.0205));
  keys(put, [[0.06, 0.55], [0.06, 0.52]], c.front + 0.02);
  put(DARK, (m) => box(m, [-0.08, 0.08], [0.12, 0.34], [c.front - 0.02, c.front + 0.08], 0.012));
  put("steel", (m) => box(m, [-0.06, 0.06], [0.04, 0.12], [c.front, c.front + 0.06], 0.006));
  put(NAVY, (m) => box(m, [-0.18, -0.12], [0.03, 0.4], [-0.16, 0.06], 0.02));
}

function tma(put) {
  put("#b9bec2", (m) => box(m, [-0.16, 0.16], [0, 0.03], [-0.18, 0.22], 0.01));
  const c = cabinet(put, { w: 0.26, d: 0.32, h: 0.46, at: [0, -0.02], body: NAVY, radius: 0.012 });
  put("#9aa3ae", (m) => frontPatch(m, [-0.11, 0.11], [0.1, 0.34], c.front + 0.0015));
  put({ color: [0.75, 0.82, 0.88], shine: 120, spec: 0.8, alpha: 0.35, glass: true }, (m) => box(m, [-0.12, 0.12], [0.09, 0.35], [c.front, c.front + 0.01], 0.004));
  put(DARK, (m) => box(m, [-0.13, 0.13], [0.36, 0.44], [c.front - 0.01, c.front + 0.012], 0.006));
  put("glossBlack", (m) => frontPatch(m, [-0.1, 0.0], [0.39, 0.42], c.front + 0.0125));
  put("#f4f4f2", (m) => box(m, [-0.12, 0.12], [0.46, 0.72], [-0.17, 0.13], 0.03));
  put(NAVY, (m) => [-1, 1].forEach((s) => box(m, s < 0 ? [-0.2, -0.13] : [0.13, 0.2], [0.03, 0.42], [-0.16, 0.08], 0.02)));
}

const BUILDERS = { dma, dsc, sta, tma };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.dsc)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
