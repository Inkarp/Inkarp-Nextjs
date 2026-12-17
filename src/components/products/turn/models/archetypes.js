// Shared shapes for the drawn turntable models of whole product ranges:
// cabinets and benchtop boxes (ovens, chambers, storage, analysers), shaker
// bases with what they carry, baths, round glassware. Each takes a `put`
// (from painter) and a plain spec, so a range's file is mostly a table of
// specs read off the product photos. Units: metres-ish; describe() frames
// whatever size comes out. The front faces +z. No lettering or readings.

import { addVertex, along, block, box, createMesh, curve, disc, frontPatch, lathe, MATERIALS, moveTo, placed, rod, slopedBody, TAU, torus, tube } from "./kit";

/** A material from a hex colour, a MATERIALS name, or a material object. */
export function mat(value, shine = 30, spec = 0.25) {
  if (typeof value !== "string") return value;
  if (MATERIALS[value]) return MATERIALS[value];
  const n = Number.parseInt(value.slice(1), 16);
  return { color: [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255], shine, spec };
}

/** put(material, mesh => …): build a mesh and add it as one part. */
export function painter(add) {
  return (material, fn) => {
    const mesh = createMesh();
    fn(mesh);
    if (mesh.positions.length) add(mesh, mat(material));
  };
}

/** A flat rectangle facing up at height y. */
export function topPatch(mesh, [x0, x1], [z0, z1], y) {
  const c = [
    [x0, z0],
    [x1, z0],
    [x1, z1],
    [x0, z1],
  ].map(([x, z]) => addVertex(mesh, [x, y, z], [0, 1, 0]));
  mesh.indices.push(c[0], c[1], c[2], c[0], c[2], c[3]);
}

/** A flat rectangle facing +x (side = 1) or -x (side = -1) at x. */
export function sidePatch(mesh, x, [y0, y1], [z0, z1], side = 1) {
  const c = [
    [y0, z0],
    [y0, z1],
    [y1, z1],
    [y1, z0],
  ].map(([y, z]) => addVertex(mesh, [x, y, z], [side, 0, 0]));
  mesh.indices.push(c[0], c[1], c[2], c[0], c[2], c[3]);
}

export const range = (a, b, n) => Array.from({ length: n }, (_, i) => (n === 1 ? (a + b) / 2 : a + ((b - a) * i) / (n - 1)));

/** Feet or castors under a footprint [x0, x1] × [z0, z1], height h. */
export function legs(put, [x0, x1], [z0, z1], { h = 0.03, type = "feet", colour = "#2a2c2e", inset = 0.05 } = {}) {
  const spots = [
    [x0 + inset, z0 + inset],
    [x1 - inset, z0 + inset],
    [x0 + inset, z1 - inset],
    [x1 - inset, z1 - inset],
  ];
  if (type === "castors") {
    put(colour, (m) =>
      spots.forEach(([x, z]) => {
        box(m, [x - 0.02, x + 0.02], [h * 0.55, h], [z - 0.02, z + 0.02], 0.006);
        lathe(m, [[0, 0], [h * 0.3, 0], [h * 0.3, 0], [h * 0.3, 0.03], [h * 0.3, 0.03], [0, 0.03]], { segments: 14, place: along([x - 0.015, h * 0.3, z], [1, 0, 0]) });
      })
    );
  } else {
    put(colour, (m) => spots.forEach(([x, z]) => disc(m, x, z, Math.min(0.03, inset * 0.6), 0, h, 16)));
  }
}

/**
 * A box-shaped instrument seen from the front: body, plinth, legs, and on its
 * front doors (with windows, shelves, handles), raised panels (screens, keys,
 * knobs), flat patches, grilles and gauges; plus extra blocks and discs.
 * Front-feature coordinates are absolute x and y on the front face.
 */
export function cabinet(put, o) {
  const { w, d, h, at = [0, 0], radius = 0.02 } = o;
  const [cx, cz] = at;
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const z0 = cz - d / 2;
  const fz = cz + d / 2;
  const lift = o.legs ? (o.legs.h ?? 0.03) : 0;
  if (o.legs) legs(put, [x0, x1], [z0, fz], o.legs);
  put(o.body ?? "#f2f3f3", (m) => box(m, [x0, x1], [lift, lift + h], [z0, fz], radius));
  if (o.sides) put(o.sides, (m) => [x0 - 0.004, x1 - 0.002].forEach((sx) => box(m, [sx, sx + 0.006], [lift + 0.01, lift + h - 0.01], [z0 + 0.01, fz - 0.01], 0.002)));
  if (o.plinth) put(o.plinth.colour, (m) => box(m, [x0 - 0.003, x1 + 0.003], [lift, lift + o.plinth.h], [z0 - 0.003, fz + 0.004], radius));
  const y = (v) => lift + v;
  const X = (v) => cx + v;
  (o.patches ?? []).forEach((p) => put(p.colour, (m) => frontPatch(m, p.x.map(X), p.y.map(y), fz + (p.z ?? 0.0015))));
  (o.grilles ?? []).forEach((g) =>
    put(g.colour ?? "#9aa0a6", (m) => {
      const n = g.n ?? 8;
      const step = (g.y[1] - g.y[0]) / n;
      for (let i = 0; i < n; i += 1) box(m, g.x.map(X), [y(g.y[0] + i * step), y(g.y[0] + i * step + step * 0.45)], [fz, fz + 0.008], 0.002);
    })
  );
  (o.doors ?? []).forEach((door) => {
    const t = door.t ?? 0.018;
    const dz = fz + t;
    put(door.colour ?? o.body ?? "#f2f3f3", (m) => box(m, door.x.map(X), door.y.map(y), [fz, dz], door.radius ?? 0.012));
    if (door.frame) put(door.frame, (m) => frontPatch(m, door.x.map(X), door.y.map(y), dz + 0.0008));
    if (door.window) {
      const wx = door.window.x.map(X);
      const wy = door.window.y.map(y);
      put(door.window.interior ?? "#2b3034", (m) => frontPatch(m, wx, wy, dz + 0.0016));
      const shelves = door.window.shelves ?? 0;
      if (shelves) put(door.window.shelfColour ?? "#c9cdd1", (m) => range(wy[0], wy[1], shelves + 2).slice(1, -1).forEach((sy) => box(m, [wx[0] + 0.008, wx[1] - 0.008], [sy, sy + 0.01], [dz + 0.002, dz + 0.01], 0.002)));
      (door.window.items ?? []).forEach((item) => item(put, { x: wx, y: wy, z: dz + 0.002 }));
      put("glass", (m) => frontPatch(m, wx, wy, dz + 0.014));
    }
    const hd = door.handle;
    if (hd) {
      const hz = dz + 0.004;
      const hx = X(hd.x);
      const hy = y(hd.y);
      put(hd.colour ?? "#c9ccd0", (m) => {
        if (hd.type === "tab") box(m, [hx - 0.025, hx + 0.025], [hy - (hd.len ?? 0.1) / 2, hy + (hd.len ?? 0.1) / 2], [hz, hz + 0.03], 0.012);
        else if (hd.type === "lever") {
          box(m, [hx - 0.012, hx + 0.012], [hy - 0.02, hy + 0.02], [hz, hz + 0.02], 0.006);
          box(m, [hx - 0.012, hx + 0.012], [hy - (hd.len ?? 0.08), hy], [hz + 0.014, hz + 0.034], 0.008);
        } else {
          const len = hd.len ?? 0.3;
          box(m, [hx - 0.011, hx + 0.011], [hy - len / 2, hy + len / 2], [hz + 0.022, hz + 0.042], 0.008);
          [hy - len / 2 + 0.02, hy + len / 2 - 0.02].forEach((py) => box(m, [hx - 0.008, hx + 0.008], [py - 0.012, py + 0.012], [hz, hz + 0.03], 0.004));
        }
      });
    }
  });
  (o.panels ?? []).forEach((p) => {
    const t = p.t ?? 0.02;
    const pz = fz + (p.z ?? 0) + t;
    put(p.colour ?? "#1c9c9c", (m) => box(m, p.x.map(X), p.y.map(y), [fz + (p.z ?? 0), pz], p.radius ?? 0.01));
    if (p.screen) put(p.screen.colour ?? "glossBlack", (m) => frontPatch(m, p.screen.x.map(X), p.screen.y.map(y), pz + 0.0012));
    (p.keys ?? []).forEach(([kx, ky, r = 0.012, colour = "#d8dadc"]) => put(colour, (m) => lathe(m, [[r, 0], [r, 0.006], [0, 0.008]], { segments: 18, place: along([X(kx), y(ky), pz], [0, 0, 1]) })));
    (p.knobs ?? []).forEach(([kx, ky, r = 0.03, colour = "#c9ccd0"]) => put(colour, (m) => lathe(m, [[r, 0], [r, r * 0.7], [r * 0.9, r * 0.9], [0, r * 0.95]], { segments: 28, place: along([X(kx), y(ky), pz], [0, 0, 1]) })));
  });
  (o.gauges ?? []).forEach(([gx, gy, r = 0.04]) => {
    put("steel", (m) => lathe(m, [[r, 0], [r, 0.02], [r * 0.85, 0.022]], { segments: 32, place: along([X(gx), y(gy), fz], [0, 0, 1]) }));
    put("#f6f6f4", (m) => lathe(m, [[r * 0.85, 0.018], [0, 0.018]], { segments: 32, place: along([X(gx), y(gy), fz], [0, 0, 1]) }));
  });
  (o.blocks ?? []).forEach((b) => put(b.colour ?? o.body ?? "#f2f3f3", (m) => box(m, b.x.map(X), b.y.map(y), b.z.map((v) => cz + v), b.radius ?? 0.01)));
  (o.discs ?? []).forEach((c) => put(c.colour ?? "steel", (m) => disc(m, X(c.x), cz + c.z, c.r, y(c.y[0]), y(c.y[1]), 36)));
  return { top: lift + h, front: fz, x0, x1, z0, lift };
}

/** A pitched roof over [x0, x1] × [z0, z1] from y, ridge h above it along x (a gable lid). */
export function gable(mesh, [x0, x1], y, [z0, z1], h) {
  const zm = (z0 + z1) / 2;
  const slope = Math.hypot(h, (z1 - z0) / 2);
  const quad = (points, normal) => {
    const v = points.map((p) => addVertex(mesh, p, normal));
    mesh.indices.push(v[0], v[1], v[2], v[0], v[2], v[3]);
  };
  quad([[x0, y, z1], [x1, y, z1], [x1, y + h, zm], [x0, y + h, zm]], [0, (z1 - z0) / 2 / slope, h / slope]);
  quad([[x0, y, z0], [x0, y + h, zm], [x1, y + h, zm], [x1, y, z0]], [0, (z1 - z0) / 2 / slope, -h / slope]);
  [x0, x1].forEach((x, i) => {
    const v = [[x, y, z0], [x, y, z1], [x, y + h, zm]].map((p) => addVertex(mesh, p, [i ? 1 : -1, 0, 0]));
    mesh.indices.push(...v);
  });
}

/**
 * Something seen through a window (cylinders, flasks): the front half of a
 * lathe profile, pressed flat to `depth` so it fits between the back of the
 * window and the glass, shaded as if round.
 */
export function relief(put, colour, profile, x, y, z, depth = 0.008, segments = 20) {
  const r = Math.max(...profile.map((p) => p[0])) || 1;
  put(colour, (m) => lathe(m, profile, { segments, from: 0, to: Math.PI, place: (p, n) => [[p[0] + x, p[1] + y, z + (p[2] * depth) / r], n] }));
}

/** An Erlenmeyer flask standing at (x, y, z), with liquid. */
export function erlenmeyer(put, x, y, z, r = 0.05, h = 0.12, liquid = "#3aa7d8") {
  put("glass", (m) => lathe(m, [[0, 0], [r, 0], [r, 0.012], [r * 0.32, h * 0.74], [r * 0.26, h * 0.8], [r * 0.26, h]], { segments: 28, place: moveTo(x, y, z) }));
  if (liquid) put({ ...mat(liquid, 60, 0.4), alpha: 0.7, glass: true }, (m) => lathe(m, [[0, 0.004], [r * 0.94, 0.004], [r * 0.7, h * 0.3], [0, h * 0.3]], { segments: 24, place: moveTo(x, y, z) }));
}

/** A flask clamp: base ring, springs and a top ring, holding an Erlenmeyer. */
export function clamp(put, x, y, z, r = 0.05, colour = "steel", flask = "#3aa7d8") {
  put(colour, (m) => {
    torus(m, r + 0.008, 0.006, { segments: 28, sides: 6, place: moveTo(x, y + 0.006, z) });
    torus(m, r * 0.55 + 0.008, 0.005, { segments: 24, sides: 6, place: moveTo(x, y + 0.07, z) });
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * TAU + 0.4;
      rod(m, [x + Math.cos(a) * (r + 0.008), y + 0.006, z + Math.sin(a) * (r + 0.008)], [x + Math.cos(a) * (r * 0.55 + 0.008), y + 0.07, z + Math.sin(a) * (r * 0.55 + 0.008)], 0.004, 6);
    }
  });
  if (flask !== false) erlenmeyer(put, x, y + 0.002, z, r, r * 2.4, flask);
}

/** What a shaker platform carries, laid out over [x0, x1] × [z0, z1] at height y. */
export function load(put, kind, [x0, x1], [z0, z1], y, o = {}) {
  const cols = o.cols ?? 3;
  const rows = o.rows ?? 2;
  const xs = range(x0 + (x1 - x0) / (cols * 2), x1 - (x1 - x0) / (cols * 2), cols);
  const zs = range(z0 + (z1 - z0) / (rows * 2), z1 - (z1 - z0) / (rows * 2), rows);
  const cell = Math.min((x1 - x0) / cols, (z1 - z0) / rows);
  if (kind === "clamps") xs.forEach((x) => zs.forEach((z) => clamp(put, x, y, z, cell * 0.34, o.colour ?? "steel", o.flask ?? "#3aa7d8")));
  if (kind === "plates")
    xs.forEach((x) =>
      zs.forEach((z) => {
        put(o.colour ?? "#f4f6f8", (m) => box(m, [x - cell * 0.42, x + cell * 0.42], [y, y + 0.03], [z - cell * 0.3, z + cell * 0.3], 0.006));
        put({ ...MATERIALS.glass, alpha: 0.35 }, (m) => box(m, [x - cell * 0.43, x + cell * 0.43], [y + 0.03, y + 0.042], [z - cell * 0.31, z + cell * 0.31], 0.006));
      })
    );
  if (kind === "tray") {
    put({ ...MATERIALS.glass, alpha: 0.4 }, (m) => box(m, [x0, x1], [y, y + 0.03], [z0, z1], 0.02));
    const colours = o.tubes ?? ["#e23b4a", "#3a7be0", "#f2c230", "#33b07a"];
    colours.forEach((c, i) => {
      const zz = z0 + ((z1 - z0) * (i + 0.6)) / (colours.length + 0.2);
      put(c, (m) => lathe(m, [[0, 0], [0.026, 0], [0.026, 0], [0.026, (x1 - x0) * 0.5], [0, (x1 - x0) * 0.5]], { segments: 16, place: along([x0 + (x1 - x0) * (i % 2 ? 0.4 : 0.1), y + 0.058, zz], [1, 0, 0]) }));
    });
    put(o.strap ?? "#f4f6f8", (m) => [0.33, 0.66].forEach((f) => box(m, [x0 + (x1 - x0) * f - 0.012, x0 + (x1 - x0) * f + 0.012], [y + 0.03, y + 0.09], [z0, z1], 0.004)));
  }
  if (kind === "block") {
    put(o.colour ?? "#3a3634", (m) => box(m, [x0, x1], [y, y + (o.h ?? 0.08)], [z0, z1], 0.012));
    put("#121212", (m) => xs.forEach((x) => zs.forEach((z) => disc(m, x, z, cell * 0.28, y + (o.h ?? 0.08), y + (o.h ?? 0.08) + 0.002, 16))));
  }
  if (kind === "racks")
    xs.forEach((x) =>
      zs.forEach((z) => {
        put("steel", (m) => {
          box(m, [x - cell * 0.4, x + cell * 0.4], [y + 0.05, y + 0.056], [z - cell * 0.3, z + cell * 0.3], 0.003);
          [-1, 1].forEach((s) => box(m, [x + s * cell * 0.4 - 0.004, x + s * cell * 0.4 + 0.004], [y, y + 0.056], [z - cell * 0.3, z + cell * 0.3], 0.002));
        });
        put("glass", (m) => range(x - cell * 0.3, x + cell * 0.3, 4).forEach((tx) => lathe(m, [[0.012, y + 0.01], [0.012, y + 0.12]], { segments: 10, place: moveTo(tx, 0, z) })));
      })
    );
}

/**
 * A benchtop base with a sloping front panel (shakers, stirrers, heating
 * blocks): body, a panel and accent band, screen, keys and knobs on the
 * slope, and a platform on top carrying a load (see load()).
 */
export function shakerBase(put, o) {
  const { w, d, h, frontH = h * 0.55, crease = d * 0.1 } = o;
  const body = slopedBody({ halfX: w / 2, back: -d / 2, front: d / 2, radius: o.radius ?? 0.04, top: h, crease, frontTop: frontH });
  put(o.foot ?? "#1d1f21", (m) => block(m, body.outline(0.015), 0, () => 0.012));
  put(o.colour ?? "#1c9c9c", (m) => block(m, body.outline(), 0.012, body.topAt, body.split));
  if (o.panel) put(o.panel, (m) => body.patch(m, [-w / 2 + 0.03, w / 2 - 0.03], [crease + 0.012, d / 2 - 0.012]));
  if (o.band) put(o.band, (m) => frontPatch(m, [-w / 2 + 0.04, w / 2 - 0.04], [0.016, 0.016 + (o.bandH ?? frontH * 0.4)], d / 2 + 0.0015));
  if (o.screen) put(o.screenColour ?? "glossBlack", (m) => body.patch(m, o.screen.x, o.screen.z, 0.005));
  (o.keys ?? []).forEach(([x, z, r = 0.012, c = "#d8dadc"]) => put(c, (m) => lathe(m, [[r, 0], [r, 0.006], [0, 0.008]], { segments: 16, place: body.onPanel(x, z) })));
  (o.knobs ?? []).forEach(([x, z, r = 0.035, c = "#1c9c9c"]) => put(c, (m) => lathe(m, [[r, 0], [r, r * 0.6], [r * 0.9, r * 0.8], [0, r * 0.85]], { segments: 28, place: body.onPanel(x, z) })));
  let top = h;
  const p = o.platform;
  if (p) {
    const pz = p.z ?? -d * 0.06;
    const py = h + (p.gap ?? 0.015);
    if (p.gap !== 0) put("#3a3c3e", (m) => box(m, [-0.05, 0.05], [h - 0.01, py], [pz - 0.05, pz + 0.05], 0.02));
    put(p.colour ?? "#d9dcdf", (m) => box(m, [-p.w / 2, p.w / 2], [py, py + (p.t ?? 0.022)], [pz - p.d / 2, pz + p.d / 2], p.radius ?? 0.02));
    top = py + (p.t ?? 0.022);
    if (p.mat) put(p.mat, (m) => topPatch(m, [-p.w / 2 + 0.02, p.w / 2 - 0.02], [pz - p.d / 2 + 0.02, pz + p.d / 2 - 0.02], top + 0.001));
    if (p.load) load(put, p.load, [-p.w / 2 + 0.025, p.w / 2 - 0.025], [pz - p.d / 2 + 0.025, pz + p.d / 2 - 0.025], top, { ...p, colour: p.loadColour });
  }
  return { body, top };
}

/**
 * A bath: a cabinet with an opening on top (dark, or water), an optional
 * lid (clear dome or gable, or a flat cover) and a circulator head.
 */
export function bath(put, o) {
  const c = cabinet(put, o);
  const [cx, cz] = o.at ?? [0, 0];
  const rim = o.rim ?? 0.03;
  const ox = [cx - o.w / 2 + rim, cx + o.w / 2 - rim];
  const oz = [cz - o.d / 2 + rim + (o.openBack ?? 0), cz + o.d / 2 - rim - (o.openFront ?? 0)];
  put(o.inner ?? "#22272b", (m) => topPatch(m, ox, oz, c.top + 0.001));
  if (o.water) put({ ...mat("#5fb6d6", 90, 0.7), alpha: 0.45, glass: true }, (m) => topPatch(m, ox, oz, c.top + 0.003));
  if (o.holes) {
    const [nx, nz] = o.holes;
    put("#e8eaec", (m) => topPatch(m, ox, oz, c.top + 0.004));
    put("#2a2d30", (m) => range(ox[0] + 0.04, ox[1] - 0.04, nx).forEach((x) => range(oz[0] + 0.04, oz[1] - 0.04, nz).forEach((z) => disc(m, x, z, 0.016, c.top + 0.004, c.top + 0.006, 14))));
  }
  if (o.cover) put(o.cover, (m) => box(m, ox, [c.top, c.top + 0.02], oz, 0.01));
  if (o.lid === "dome") put({ ...MATERIALS.glass, alpha: 0.22 }, (m) => box(m, [ox[0] - 0.01, ox[1] + 0.01], [c.top, c.top + (o.lidH ?? 0.12)], [oz[0] - 0.01, oz[1] + 0.01], 0.05));
  if (o.lid === "gable") put({ ...MATERIALS.glass, alpha: 0.22 }, (m) => gable(m, [ox[0] - 0.01, ox[1] + 0.01], c.top, [oz[0] - 0.01, oz[1] + 0.01], o.lidH ?? 0.1));
  const hd = o.head;
  if (hd) {
    const hx = [cx + hd.x - hd.w / 2, cx + hd.x + hd.w / 2];
    const hzr = [cz + hd.z - hd.d / 2, cz + hd.z + hd.d / 2];
    put(hd.colour ?? "#f2f3f3", (m) => box(m, hx, [c.top, c.top + hd.h], hzr, 0.02));
    if (hd.face) put(hd.face, (m) => frontPatch(m, [hx[0] + 0.01, hx[1] - 0.01], [c.top + 0.02, c.top + hd.h - 0.02], hzr[1] + 0.0015));
    put("glossBlack", (m) => frontPatch(m, [hx[0] + hd.w * 0.15, hx[1] - hd.w * 0.15], [c.top + hd.h * 0.5, c.top + hd.h * 0.85], hzr[1] + 0.003));
    if (hd.knob) put("#d8dadc", (m) => lathe(m, [[0.022, 0], [0.022, 0.016], [0, 0.02]], { segments: 20, place: along([cx + hd.x + hd.w * 0.3, c.top + hd.h * 0.28, hzr[1]], [0, 0, 1]) }));
  }
  return c;
}

/**
 * A wedge-shaped housing standing at (x, z): flat at the back for `crease`
 * of its depth, then sloping down to `front` (terminals, meters, balance
 * bases, displays). A screen sits on the slope, inset by `screen`; `line`
 * draws a light strip along the foot of the front. Returns the slopedBody.
 */
export function wedge(put, { x = 0, z = 0, w, d, back, front, crease = 0, colour = "#f2f3f3", radius = 0.015, screen = 0.012, screenColour = "glossBlack", screenZ = null, line = null, foot = null, footH = 0.006 }) {
  const c = -d / 2 + Math.max(d * crease, 0.002);
  const body = slopedBody({ halfX: w / 2, back: -d / 2, front: d / 2, radius, top: back, crease: c, frontTop: front });
  const at = moveTo(x, 0, z);
  const lift = foot ? footH : 0;
  if (foot) put(foot, (m) => placed(m, at, (mm) => block(mm, body.outline(footH > 0.01 ? 0.002 : 0.01), 0, () => lift)));
  put(colour, (m) => placed(m, at, (mm) => block(mm, body.outline(), lift, (zz) => body.topAt(zz) + lift, body.split)));
  if (screen !== false) {
    const [z0, z1] = screenZ ?? [c + screen, d / 2 - screen];
    put(screenColour, (m) => placed(m, moveTo(x, lift, z), (mm) => body.patch(mm, [-w / 2 + screen, w / 2 - screen], [z0, z1], 0.002)));
  }
  if (line) put(line, (m) => frontPatch(m, [x - w / 2 + radius, x + w / 2 - radius], [lift + 0.002, lift + 0.007], z + d / 2 + 0.001));
  return body;
}

/** A cable or hose along a smooth curve through the control points. */
export function cable(put, colour, controls, radius = 0.005, sides = 8) {
  put(colour, (m) => tube(m, curve(controls), radius, { sides }));
}

/** A beaker (open glass cylinder with a lip) at (x, y, z), optionally with liquid up to `fill` of its height. */
export function beaker(put, x, y, z, r, h, liquid = null, fill = 0.6) {
  put("glass", (m) => lathe(m, [[0, 0], [r, 0], [r, 0], [r, h], [r * 1.06, h]], { segments: 28, place: moveTo(x, y, z) }));
  if (liquid) put({ ...mat(liquid, 70, 0.4), alpha: 0.65, glass: true }, (m) => lathe(m, [[0, 0.003], [r * 0.96, 0.003], [r * 0.96, h * fill], [0, h * fill]], { segments: 24, place: moveTo(x, y, z) }));
}

/** A glass draft shield or hood: clear walls in a frame, with corner posts. */
export function glassBox(put, [x0, x1], [y0, y1], [z0, z1], { frame = "#dfe2e4", posts = "#4b5056", top = 0.014, alpha = 0.16 } = {}) {
  put({ ...MATERIALS.glass, alpha }, (m) => box(m, [x0, x1], [y0, y1 - top], [z0, z1], 0.004));
  if (frame) put(frame, (m) => box(m, [x0 - 0.004, x1 + 0.004], [y1 - top, y1], [z0 - 0.004, z1 + 0.004], 0.006));
  if (posts)
    put(posts, (m) =>
      [
        [x0, z0],
        [x1, z0],
        [x0, z1],
        [x1, z1],
      ].forEach(([px, pz]) => box(m, [px - 0.005, px + 0.005], [y0, y1 - top], [pz - 0.005, pz + 0.005], 0.002))
    );
}
