// Shared pieces for the drawn turntable models (one file per product family
// in this folder). Units are the model's own: y is up and the front of the
// product faces +z, so yaw 0 is the front view. Each model is an
// illustration from its product photo, not a scan: what the photo does not
// show is left plain rather than invented, and no logos, lettering or
// display readings are drawn.

export const TAU = Math.PI * 2;

/** Materials. color is sRGB 0–1; glass parts are drawn last, back to front. */
export const MATERIALS = {
  glass: { color: [0.82, 0.9, 0.96], shine: 140, spec: 1, alpha: 0.16, glass: true },
  coil: { color: [0.78, 0.86, 0.92], shine: 120, spec: 0.9, alpha: 0.34, glass: true },
  black: { color: [0.08, 0.08, 0.09], shine: 40, spec: 0.35 },
  glossBlack: { color: [0.07, 0.065, 0.07], shine: 120, spec: 0.9 },
  rubber: { color: [0.12, 0.12, 0.13], shine: 14, spec: 0.12 },
  darkGrey: { color: [0.27, 0.28, 0.3], shine: 26, spec: 0.22 },
  graphite: { color: [0.2, 0.21, 0.22], shine: 30, spec: 0.25 },
  aluminium: { color: [0.78, 0.79, 0.8], shine: 60, spec: 0.55 },
  steel: { color: [0.74, 0.75, 0.77], shine: 90, spec: 0.85 },
  white: { color: [0.93, 0.93, 0.92], shine: 24, spec: 0.16 },
  orange: { color: [0.93, 0.43, 0.11], shine: 70, spec: 0.55 },
  green: { color: [0.02, 0.6, 0.38], shine: 80, spec: 0.6 },
  copper: { color: [0.78, 0.5, 0.32], shine: 90, spec: 0.85 },
};

export const createMesh = () => ({ positions: [], normals: [], indices: [] });

export function addVertex(mesh, point, normal) {
  mesh.positions.push(point[0], point[1], point[2]);
  mesh.normals.push(normal[0], normal[1], normal[2]);
  return mesh.positions.length / 3 - 1;
}

const samePoint = (a, b) => Math.abs(a[0] - b[0]) < 1e-7 && Math.abs(a[1] - b[1]) < 1e-7;

/**
 * Turn a profile of [radius, y] points round the y axis (all the way, or
 * from one angle to another). Repeat a point to put a hard edge there.
 * `place` moves each point and normal afterwards (see moveTo, pose, along).
 */
export function lathe(mesh, profile, { segments = 48, from = 0, to = TAU, place = null } = {}) {
  const base = mesh.positions.length / 3;
  const stride = segments + 1;
  profile.forEach((point, index) => {
    const before = index > 0 && !samePoint(profile[index - 1], point) ? profile[index - 1] : point;
    const after = index < profile.length - 1 && !samePoint(profile[index + 1], point) ? profile[index + 1] : point;
    const dr = after[0] - before[0];
    const dy = after[1] - before[1];
    const length = Math.hypot(dr, dy) || 1;
    const nr = dy / length;
    const ny = -dr / length;
    for (let step = 0; step <= segments; step += 1) {
      const angle = from + ((to - from) * step) / segments;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      let p = [point[0] * cos, point[1], point[0] * sin];
      let n = [nr * cos, ny, nr * sin];
      if (place) [p, n] = place(p, n);
      addVertex(mesh, p, n);
    }
  });
  for (let ring = 0; ring < profile.length - 1; ring += 1) {
    if (samePoint(profile[ring], profile[ring + 1])) continue;
    for (let step = 0; step < segments; step += 1) {
      const a = base + ring * stride + step;
      const c = a + stride;
      mesh.indices.push(a, c, a + 1, a + 1, c, c + 1);
    }
  }
}

export const moveTo = (x, y, z) => (p, n) => [[p[0] + x, p[1] + y, p[2] + z], n];

/** Rotate about x, then z, then y (radians), then move. */
export function pose({ x = 0, y = 0, z = 0, tiltX = 0, tiltZ = 0, turnY = 0 } = {}) {
  const [cx, sx, cz, sz, cy, sy] = [Math.cos(tiltX), Math.sin(tiltX), Math.cos(tiltZ), Math.sin(tiltZ), Math.cos(turnY), Math.sin(turnY)];
  const rotate = (v) => {
    const a = [v[0], v[1] * cx - v[2] * sx, v[1] * sx + v[2] * cx];
    const b = [a[0] * cz - a[1] * sz, a[0] * sz + a[1] * cz, a[2]];
    return [b[0] * cy + b[2] * sy, b[1], -b[0] * sy + b[2] * cy];
  };
  return (p, n) => {
    const q = rotate(p);
    return [[q[0] + x, q[1] + y, q[2] + z], rotate(n)];
  };
}

/** Lay a lathe's y axis along `direction` from `origin` (for tilted cylinders, flasks, nuts). */
export function along(origin, direction) {
  const length = Math.hypot(...direction) || 1;
  const d = direction.map((v) => v / length);
  // Rotate (0, 1, 0) onto d about the axis (0,1,0) × d.
  const axis = [d[2], 0, -d[0]];
  const sin = Math.hypot(axis[0], axis[2]);
  const cos = d[1];
  const k = sin > 1e-9 ? [axis[0] / sin, 0, axis[2] / sin] : [1, 0, 0];
  const rotate = (v) => {
    if (sin < 1e-9 && cos > 0) return v;
    const dot = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
    const cross = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
    return [0, 1, 2].map((i) => v[i] * cos + cross[i] * sin + k[i] * dot * (1 - cos));
  };
  return (p, n) => {
    const q = rotate(p);
    return [[q[0] + origin[0], q[1] + origin[1], q[2] + origin[2]], rotate(n)];
  };
}

/** A ring (torus) of `major` radius in the x–z plane, tube radius `minor`. */
export function torus(mesh, major, minor, { segments = 48, sides = 10, place = null } = {}) {
  const profile = [];
  for (let step = 0; step <= sides; step += 1) {
    const angle = (step / sides) * TAU;
    profile.push([major + minor * Math.cos(angle), minor * Math.sin(angle)]);
  }
  lathe(mesh, profile, { segments, place });
}

/** A rounded rectangle in plan (x, z); with splitZ, a point is added where the outline crosses that z. */
export function roundedRect(halfX, back, front, radius, splitZ = null, left = -halfX) {
  const corners = [
    [halfX - radius, front - radius, 0],
    [left + radius, front - radius, Math.PI / 2],
    [left + radius, back + radius, Math.PI],
    [halfX - radius, back + radius, Math.PI * 1.5],
  ];
  const outline = [];
  corners.forEach(([cx, cz, start]) => {
    for (let step = 0; step <= 6; step += 1) {
      const angle = start + (step / 6) * (Math.PI / 2);
      outline.push([cx + radius * Math.cos(angle), cz + radius * Math.sin(angle)]);
    }
  });
  if (splitZ === null) return outline;
  const points = [];
  outline.forEach((point, index) => {
    const next = outline[(index + 1) % outline.length];
    points.push(point);
    if ((point[1] - splitZ) * (next[1] - splitZ) < 0) {
      const t = (splitZ - point[1]) / (next[1] - point[1]);
      points.push([point[0] + (next[0] - point[0]) * t, splitZ]);
    }
  });
  return points;
}

/**
 * Walls and top of a block on the outline `points` (plan x, z), from y0 up
 * to heightAt(z). With `split` ({ z, normal }), the top is flat behind z
 * and slopes in front of it with that normal (a sloping control panel).
 */
export function block(mesh, points, y0, heightAt, split = null) {
  const count = points.length;
  const centre = points.reduce((sum, p) => [sum[0] + p[0] / count, sum[1] + p[1] / count], [0, 0]);
  const edgeNormals = points.map((point, index) => {
    const next = points[(index + 1) % count];
    let nx = next[1] - point[1];
    let nz = -(next[0] - point[0]);
    const length = Math.hypot(nx, nz) || 1;
    nx /= length;
    nz /= length;
    const mid = [(point[0] + next[0]) / 2 - centre[0], (point[1] + next[1]) / 2 - centre[1]];
    return mid[0] * nx + mid[1] * nz < 0 ? [-nx, -nz] : [nx, nz];
  });

  const wall = points.map((point, index) => {
    const a = edgeNormals[(index - 1 + count) % count];
    const b = edgeNormals[index];
    const length = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1;
    const normal = [(a[0] + b[0]) / length, 0, (a[1] + b[1]) / length];
    return [addVertex(mesh, [point[0], y0, point[1]], normal), addVertex(mesh, [point[0], heightAt(point[1]), point[1]], normal)];
  });
  wall.forEach(([bottom, top], index) => {
    const [nextBottom, nextTop] = wall[(index + 1) % count];
    mesh.indices.push(bottom, nextBottom, top, top, nextBottom, nextTop);
  });

  const fan = (selected, normal) => {
    const middle = selected.reduce((sum, p) => [sum[0] + p[0] / selected.length, sum[1] + p[1] / selected.length], [0, 0]);
    const hub = addVertex(mesh, [middle[0], heightAt(middle[1]), middle[1]], normal);
    const rim = selected.map((p) => addVertex(mesh, [p[0], heightAt(p[1]), p[1]], normal));
    rim.forEach((vertex, index) => mesh.indices.push(hub, vertex, rim[(index + 1) % rim.length]));
  };
  if (!split) {
    fan(points, [0, 1, 0]);
  } else {
    fan(points.filter((p) => p[1] <= split.z + 1e-6), [0, 1, 0]);
    fan(points.filter((p) => p[1] >= split.z - 1e-6), split.normal);
  }
}

/** A rounded box: x0–x1, y0–y1, z0–z1, corners rounded in plan. */
export function box(mesh, [x0, x1], [y0, y1], [z0, z1], radius = 0.01) {
  const r = Math.min(radius, (x1 - x0) / 2 - 1e-4, (z1 - z0) / 2 - 1e-4);
  block(mesh, roundedRect(x1, z0, z1, Math.max(r, 1e-4), null, x0), y0, () => y1);
}

/**
 * A housing whose top is flat at the back and slopes down to a front
 * control panel from `crease` forward. Gives its outline, the height of its
 * top at z, the panel's normal, and onPanel(x, z) to stand parts on the panel.
 */
export function slopedBody({ halfX, back, front, radius, top, crease, frontTop }) {
  const slope = (top - frontTop) / (front - crease);
  const topAt = (z) => (z <= crease ? top : top - (z - crease) * slope);
  const tilt = Math.atan(slope);
  const normal = [0, Math.cos(tilt), Math.sin(tilt)];
  const outline = (inset = 0) => roundedRect(halfX - inset, back + inset, front - inset, radius, crease);
  const turn = (v) => [v[0], v[1] * Math.cos(tilt) - v[2] * Math.sin(tilt), v[1] * Math.sin(tilt) + v[2] * Math.cos(tilt)];
  const onPanel = (x, z, lift = 0) => (p, n) => {
    const q = turn(p);
    return [[q[0] + x, q[1] + topAt(z) + lift, q[2] + z], turn(n)];
  };
  /** A flat patch on the panel between plan corners (x0, z0)–(x1, z1). */
  const patch = (mesh, [x0, x1], [z0, z1], lift = 0.003) => {
    const corners = [
      [x0, z0],
      [x1, z0],
      [x1, z1],
      [x0, z1],
    ].map(([x, z]) => addVertex(mesh, [x, topAt(z) + lift, z], normal));
    mesh.indices.push(corners[0], corners[1], corners[2], corners[0], corners[2], corners[3]);
  };
  return { topAt, tilt, normal, outline, onPanel, patch, split: { z: crease, normal } };
}

/** A flat rectangle facing +z at depth z (a display or label window on a front face). */
export function frontPatch(mesh, [x0, x1], [y0, y1], z) {
  const corners = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
  ].map(([x, y]) => addVertex(mesh, [x, y, z], [0, 0, 1]));
  mesh.indices.push(corners[0], corners[1], corners[2], corners[0], corners[2], corners[3]);
}

/** Collects meshes as GPU-ready parts. `shiftX` moves the whole model sideways (to put the turn axis under its middle). */
export function collector(shiftX = 0) {
  const parts = [];
  const add = (mesh, material) => {
    if (mesh.positions.length / 3 > 65535) throw new Error("A turn model part has too many vertices for 16-bit indices");
    const count = mesh.positions.length / 3;
    const centre = [0, 0, 0];
    const positions = new Float32Array(mesh.positions);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] += shiftX;
      centre[0] += positions[i] / count;
      centre[1] += positions[i + 1] / count;
      centre[2] += positions[i + 2] / count;
    }
    parts.push({ alpha: 1, glass: false, ...material, centre, positions, normals: new Float32Array(mesh.normals), indices: new Uint16Array(mesh.indices) });
  };
  return { parts, add };
}

/** Where `count` marks sit on a turntable ring of `radius` on the floor, the first at the front; later marks follow it round to the front as the model turns. */
export function ringPoints(radius, count) {
  return Array.from({ length: count }, (_, index) => {
    const angle = -(index / count) * TAU;
    return [radius * Math.sin(angle), 0.012, radius * Math.cos(angle)];
  });
}

/** A turntable ring on the floor round the model, with a red mark per point (for stats that ride round with it). */
export function buildRingParts(radius, count) {
  const { parts, add } = collector();
  const ring = createMesh();
  lathe(ring, [[radius + 0.014, 0.004], [radius - 0.014, 0.004]], { segments: 128 });
  add(ring, { color: [0.62, 0.62, 0.64], shine: 20, spec: 0.1 });
  const marks = createMesh();
  ringPoints(radius, count).forEach(([x, , z]) => lathe(marks, [[0.042, 0.004], [0.042, 0.014], [0.042, 0.014], [0, 0.014]], { segments: 24, place: moveTo(x, 0, z) }));
  add(marks, { color: [0.75, 0, 0.06], shine: 50, spec: 0.4 });
  return parts;
}

/** A solid cylinder (closed both ends) standing at (x, z) from y0 to y1. */
export function disc(mesh, x, z, radius, y0, y1, segments = 48) {
  lathe(mesh, [[0, y0], [radius, y0], [radius, y0], [radius, y1], [radius, y1], [0, y1]], { segments, place: moveTo(x, 0, z) });
}

/** A straight rod (open-ended cylinder) from one point to another. */
export function rod(mesh, from, to, radius, segments = 16) {
  const direction = to.map((v, i) => v - from[i]);
  lathe(mesh, [[radius, 0], [radius, Math.hypot(...direction)]], { segments, place: along(from, direction) });
}

/** A round-bottomed flask profile: a neck of radius `neck` up to neckTop on a bulb of `radius` centred at y. */
export function roundFlask(y, radius, neck, neckTop) {
  const start = Math.asin(Math.min(1, neck / radius));
  const profile = [[neck, neckTop]];
  for (let step = 0; step <= 16; step += 1) {
    const angle = start + ((Math.PI - start) * step) / 16;
    profile.push([radius * Math.sin(angle), y + radius * Math.cos(angle)]);
  }
  return profile;
}

/** A tube swept along a path of points (hoses, cables). */
export function tube(mesh, points, radius, { sides = 12 } = {}) {
  const base = mesh.positions.length / 3;
  let normal = null;
  points.forEach((point, index) => {
    const next = points[Math.min(index + 1, points.length - 1)];
    const prev = points[Math.max(index - 1, 0)];
    let t = next.map((v, i) => v - prev[i]);
    const length = Math.hypot(...t) || 1;
    t = t.map((v) => v / length);
    if (!normal) normal = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
    // Keep the frame from twisting: remove the tangent part of the last normal.
    const dot = normal[0] * t[0] + normal[1] * t[1] + normal[2] * t[2];
    let n = normal.map((v, i) => v - dot * t[i]);
    const nl = Math.hypot(...n) || 1;
    n = n.map((v) => v / nl);
    normal = n;
    const b = [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
    for (let side = 0; side <= sides; side += 1) {
      const angle = (side / sides) * TAU;
      const dir = [0, 1, 2].map((i) => n[i] * Math.cos(angle) + b[i] * Math.sin(angle));
      addVertex(mesh, [0, 1, 2].map((i) => point[i] + dir[i] * radius), dir);
    }
  });
  for (let ring = 0; ring < points.length - 1; ring += 1) {
    for (let side = 0; side < sides; side += 1) {
      const a = base + ring * (sides + 1) + side;
      const c = a + sides + 1;
      mesh.indices.push(a, c, a + 1, a + 1, c, c + 1);
    }
  }
}

/** Points along a smooth curve through `controls` (Catmull-Rom), for tube(). */
export function curve(controls, steps = 8) {
  const points = [];
  for (let i = 0; i < controls.length - 1; i += 1) {
    const p0 = controls[Math.max(i - 1, 0)];
    const p1 = controls[i];
    const p2 = controls[i + 1];
    const p3 = controls[Math.min(i + 2, controls.length - 1)];
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      points.push([0, 1, 2].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  points.push(controls[controls.length - 1]);
  return points;
}

/**
 * Finish a model: move it so the turn axis is under the middle of its plan,
 * and work out what TurnStats needs: the sphere the camera frames (fill < 1
 * lets the far corners run a little past the box), how far it reaches from
 * the axis (the ring goes round that), and the floor shadow (the plan of
 * whatever stands on the floor).
 */
export function describe(parts, { fill = 0.9, minReach = 0 } = {}) {
  let [minX, maxX, minY, maxY, minZ, maxZ] = [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity];
  parts.forEach(({ positions }) => {
    for (let i = 0; i < positions.length; i += 3) {
      minX = Math.min(minX, positions[i]);
      maxX = Math.max(maxX, positions[i]);
      minY = Math.min(minY, positions[i + 1]);
      maxY = Math.max(maxY, positions[i + 1]);
      minZ = Math.min(minZ, positions[i + 2]);
      maxZ = Math.max(maxZ, positions[i + 2]);
    }
  });
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const cy = (minY + maxY) / 2;
  let far = 0;
  let reach = 0;
  const floor = [Infinity, -Infinity, Infinity, -Infinity];
  const floorPoints = [];
  parts.forEach((part) => {
    const { positions } = part;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] -= cx;
      positions[i + 2] -= cz;
      const [x, y, z] = [positions[i], positions[i + 1], positions[i + 2]];
      far = Math.max(far, Math.hypot(x, y - cy, z));
      reach = Math.max(reach, Math.hypot(x, z));
      if (y < minY + 0.05) {
        floor[0] = Math.min(floor[0], x);
        floor[1] = Math.max(floor[1], x);
        floor[2] = Math.min(floor[2], z);
        floor[3] = Math.max(floor[3], z);
        floorPoints.push(x, z);
      }
    }
    part.centre = [part.centre[0] - cx, part.centre[1], part.centre[2] - cz];
  });
  // A round base (nothing on the floor reaches past a circle much) casts a round shadow, not a square one.
  const centre = [(floor[0] + floor[1]) / 2, (floor[2] + floor[3]) / 2];
  const half = [(floor[1] - floor[0]) / 2, (floor[3] - floor[2]) / 2];
  let corner = 0;
  for (let i = 0; i < floorPoints.length; i += 2) corner = Math.max(corner, Math.hypot(floorPoints[i] - centre[0], floorPoints[i + 1] - centre[1]));
  const round = corner < Math.max(...half) * 1.12;
  return {
    parts,
    bounds: { centre: [0, cy, 0], radius: far * fill },
    // minReach keeps the ring clear of a tall, thin model (as a share of the framed radius).
    footprint: Math.max(reach * 0.95, far * fill * minReach),
    shadow: { centre, half, radius: round ? Math.min(...half) : 0.05 },
  };
}

/** Run fn(mesh) to add geometry, then move just what it added with `place` (to turn or tilt boxes and blocks). */
export function placed(mesh, place, fn) {
  const start = mesh.positions.length;
  fn(mesh);
  for (let i = start; i < mesh.positions.length; i += 3) {
    const [p, n] = place([mesh.positions[i], mesh.positions[i + 1], mesh.positions[i + 2]], [mesh.normals[i], mesh.normals[i + 1], mesh.normals[i + 2]]);
    mesh.positions.splice(i, 3, p[0], p[1], p[2]);
    mesh.normals.splice(i, 3, n[0], n[1], n[2]);
  }
}
