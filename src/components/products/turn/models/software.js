// Software pages, drawn from their product pictures: the two displays of
// Affilabs.core, the laptop beside the reactors in the AVA picture, and the
// spectrometer touchscreen showing the Experiment Designer and Remote Access
// screens, laid out as in the screenshots with the words left out. Screens
// show panels and buttons only. No lettering, logos or readings.

import { painter, topPatch } from "./archetypes";
import { box, collector, describe, frontPatch, placed, pose, rod } from "./kit";

const SILVER = "aluminium";
const GLASS_FRONT = "glossBlack";

/**
 * A screen of width w and height h standing on its bottom edge at the local
 * origin, front face at z = 0. `layers` are [u0, u1, v0, v1, colour, level]
 * in shares of the picture area (u across from the left, v up from the
 * bottom); a higher level sits on top of a lower one.
 */
function screen(put, at, { w, h, depth = 0.02, bezel = 0.012, shell = SILVER, layers = [] }) {
  put(shell, (m) => placed(m, at, (mm) => box(mm, [-w / 2, w / 2], [0, h], [-depth, 0], 0.008)));
  put(GLASS_FRONT, (m) => placed(m, at, (mm) => frontPatch(mm, [-w / 2 + 0.002, w / 2 - 0.002], [0.002, h - 0.002], 0.001)));
  const iw = w - 2 * bezel;
  const ih = h - 2 * bezel;
  layers.forEach(([u0, u1, v0, v1, colour, level = 1]) =>
    put(colour, (m) =>
      placed(m, at, (mm) => frontPatch(mm, [-w / 2 + bezel + iw * u0, -w / 2 + bezel + iw * u1], [bezel + ih * v0, bezel + ih * v1], 0.0016 + level * 0.0008))
    )
  );
}

/** A desktop display on a foot and neck, turned by turnY about its foot. */
function monitor(put, { x, z, turnY = 0, w, h, lift, layers }) {
  const at = (y = 0) => pose({ x, y, z, turnY });
  put(SILVER, (m) => placed(m, at(), (mm) => box(mm, [-w * 0.17, w * 0.17], [0, 0.01], [-0.13, 0.04], 0.02)));
  put(SILVER, (m) => placed(m, at(), (mm) => box(mm, [-w * 0.09, w * 0.09], [0.01, lift + h * 0.45], [-0.04, -0.024], 0.006)));
  screen(put, at(lift), { w, h, layers });
}

/** Affilabs.core: two displays, the larger behind on the left, the other in front on the right. */
function affilabs(put) {
  monitor(put, {
    x: -0.13,
    z: -0.14,
    turnY: 0.12,
    w: 0.62,
    h: 0.37,
    lift: 0.17,
    layers: [
      [0, 1, 0, 1, "#eceef0", 0],
      [0, 1, 0.94, 1, "#d7dbe0"],
      [0.05, 0.97, 0.08, 0.9, "#ffffff"],
      [0.05, 0.055, 0.08, 0.9, "#c4c9ce", 2],
      [0.05, 0.97, 0.08, 0.085, "#c4c9ce", 2],
    ],
  });
  const rows = Array.from({ length: 7 }, (_, i) => [0.74, 0.96, 0.8 - i * 0.09, 0.805 - i * 0.09, "#d3d7db", 2]);
  monitor(put, {
    x: 0.17,
    z: 0.12,
    turnY: -0.1,
    w: 0.52,
    h: 0.32,
    lift: 0.12,
    layers: [
      [0, 1, 0, 1, "#eef0f2", 0],
      [0, 1, 0, 0.07, "#dfe2e6"],
      [0.03, 0.7, 0.12, 0.9, "#ffffff"],
      [0.03, 0.035, 0.12, 0.9, "#c4c9ce", 2],
      [0.03, 0.7, 0.12, 0.125, "#c4c9ce", 2],
      [0.73, 0.97, 0.12, 0.9, "#f8f9fa"],
      ...rows,
    ],
  });
}

/** AVA: the open laptop that runs it beside the reactors. */
function ava(put) {
  const BODY = "#c3c7cb";
  put(BODY, (m) => box(m, [-0.17, 0.17], [0, 0.016], [-0.12, 0.12], 0.012));
  put("#2a2c2f", (m) => topPatch(m, [-0.145, 0.145], [-0.105, 0.005], 0.0162));
  put("#b3b8bd", (m) => topPatch(m, [-0.055, 0.055], [0.03, 0.095], 0.0162));
  screen(put, pose({ y: 0.012, z: -0.112, tiltX: -0.3 }), {
    w: 0.34,
    h: 0.225,
    depth: 0.008,
    bezel: 0.013,
    shell: BODY,
    layers: [
      [0, 1, 0, 1, "#f2f4f6", 0],
      [0, 1, 0.9, 1, "#3c4b5c"],
      [0, 0.2, 0, 0.9, "#e1e5ea"],
      [0.24, 0.6, 0.48, 0.85, "#ffffff"],
      [0.63, 0.97, 0.48, 0.85, "#ffffff"],
      [0.24, 0.97, 0.06, 0.43, "#ffffff"],
    ],
  });
}

/** A touchscreen on a small stand, leaning back, as on the spectrometer. */
function touchscreen(put, { w, h, layers }) {
  const DARK = "#2a2c2f";
  put(DARK, (m) => box(m, [-w / 2 - 0.01, w / 2 + 0.01], [0, 0.018], [-0.13, 0.07], 0.012));
  const at = pose({ y: 0.018, z: 0.05, tiltX: -0.42 });
  screen(put, at, { w, h, depth: 0.022, bezel: 0.012, shell: "#3a3d41", layers });
  // Two struts from the base to the middle of the screen's back.
  const [[, py, pz]] = at([0, h * 0.55, -0.022], [0, 0, 1]);
  put(DARK, (m) => [-w * 0.28, w * 0.28].forEach((x) => rod(m, [x, 0.018, pz - 0.075], [x, py, pz + 0.004], 0.007, 10)));
}

/** Experiment Designer: the start screen — a button row, the large start button and its settings bar, the parameter row. */
function designer(put) {
  const top = [0.01, 0.17, 0.35, 0.51, 0.67, 0.84].map((u) => [u, u + 0.15, 0.83, 0.97, "#e8e9ea"]);
  const icons = ["#f0a020", "#3aa040", "#e0b040", "#8a8f94", "#2f6fd0", "#d84a3a"].map((c, i) => {
    const u = [0.01, 0.17, 0.35, 0.51, 0.67, 0.84][i] + 0.015;
    return [u, u + 0.035, 0.86, 0.94, c, 2];
  });
  const bottom = Array.from({ length: 5 }, (_, i) => [0.01 + i * 0.198, 0.19 + i * 0.198, 0.03, 0.17, "#e6e7e8"]);
  touchscreen(put, {
    w: 0.32,
    h: 0.215,
    layers: [[0, 1, 0, 1, "#fbfbfb", 0], ...top, ...icons, [0.35, 0.66, 0.38, 0.68, "#7ab648"], [0.35, 0.66, 0.25, 0.33, "#f08a1c"], ...bottom],
  });
}

/** Remote Access: the settings screen — tabs, the remote-desktop group with its tick box and field, the second group, the Done button. */
function remote(put) {
  const tabs = Array.from({ length: 5 }, (_, i) => [0.005 + i * 0.11, 0.105 + i * 0.11, 0.9, 0.97, i === 4 ? "#f4f5f5" : "#c9ccd0"]);
  // A framed box: an outline one level down, its fill on top.
  const framed = ([u0, u1, v0, v1], fill, line, level = 1) => [
    [u0, u1, v0, v1, line, level],
    [u0 + 0.003, u1 - 0.003, v0 + 0.006, v1 - 0.006, fill, level + 1],
  ];
  touchscreen(put, {
    w: 0.34,
    h: 0.18,
    layers: [
      [0, 1, 0, 1, "#dfe1e3", 0],
      ...tabs,
      ...framed([0.013, 0.987, 0.548, 0.862], "#f4f5f5", "#b3b8bd"),
      [0.04, 0.075, 0.73, 0.8, "#e08a2a", 3],
      ...framed([0.218, 0.832, 0.577, 0.653], "#ffffff", "#9aa0a6", 3),
      ...framed([0.843, 0.872, 0.577, 0.653], "#ffffff", "#9aa0a6", 3),
      ...framed([0.013, 0.987, 0.298, 0.502], "#f4f5f5", "#b3b8bd"),
      ...framed([0.04, 0.07, 0.36, 0.43], "#e4e6e8", "#a9aeb3", 3),
      ...framed([0.848, 0.982, 0.038, 0.142], "#f6f6f6", "#a9aeb3"),
      [0.865, 0.895, 0.065, 0.115, "#3aa040", 3],
    ],
  });
}

const BUILDERS = { affilabs, ava, designer, remote };

export default function build(variant) {
  const { parts, add } = collector();
  const put = painter(add);
  (BUILDERS[variant] ?? BUILDERS.affilabs)(put);
  return describe(parts, { fill: 0.86, minReach: 0.5 });
}
