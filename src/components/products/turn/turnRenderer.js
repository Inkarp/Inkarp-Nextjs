// Draws a drawn product model (models/*.js) with WebGL: a turntable view, lit
// by a fixed studio light so the highlights move over the parts as it turns,
// with a soft shadow on the floor and the glass drawn last, back to front.
// createTurnRenderer returns null where WebGL is not available.

const MODEL_VERTEX = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uModel;
uniform mat4 uViewProj;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 world = uModel * vec4(aPosition, 1.0);
  vWorld = world.xyz;
  vNormal = (uModel * vec4(aNormal, 0.0)).xyz;
  gl_Position = uViewProj * world;
}`;

const MODEL_FRAGMENT = `
precision highp float;
uniform vec3 uColor;
uniform float uAlpha;
uniform float uShine;
uniform float uSpec;
uniform float uGlass;
uniform vec3 uEye;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uEye - vWorld);
  if (dot(n, v) < 0.0) n = -n;
  vec3 base = pow(uColor, vec3(2.2));
  vec3 key = normalize(vec3(-0.45, 0.85, 0.6));
  vec3 fill = normalize(vec3(0.8, 0.35, 0.3));
  vec3 rim = normalize(vec3(0.15, 0.45, -0.9));
  float hemi = 0.5 + 0.5 * n.y;
  vec3 light = mix(vec3(0.07, 0.065, 0.065), vec3(0.24, 0.25, 0.27), hemi)
    + vec3(1.0, 0.97, 0.93) * 1.1 * max(dot(n, key), 0.0)
    + vec3(0.6, 0.66, 0.75) * 0.38 * max(dot(n, fill), 0.0)
    + vec3(1.0) * 0.28 * max(dot(n, rim), 0.0);
  vec3 colour = base * light;
  float spec = pow(max(dot(n, normalize(key + v)), 0.0), uShine) * uSpec
    + pow(max(dot(n, normalize(fill + v)), 0.0), uShine) * uSpec * 0.35;
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  vec3 r = reflect(-v, n);
  float sky = smoothstep(-0.15, 0.7, r.y);
  colour += vec3(spec) + uSpec * (0.03 + 0.45 * fresnel) * mix(vec3(0.03), vec3(0.9), sky);
  float alpha = uAlpha;
  if (uGlass > 0.5) alpha = clamp(uAlpha + fresnel * 0.55 + spec * 0.7, 0.0, 0.92);
  colour = pow(colour, vec3(1.0 / 2.2));
  gl_FragColor = vec4(colour * alpha, alpha);
}`;

const SHADOW_VERTEX = `
attribute vec2 aCorner;
uniform mat4 uModel;
uniform mat4 uViewProj;
varying vec2 vLocal;
void main() {
  vLocal = aCorner;
  gl_Position = uViewProj * (uModel * vec4(aCorner.x, 0.0, aCorner.y, 1.0));
}`;

const SHADOW_FRAGMENT = `
precision mediump float;
uniform vec4 uBox;
uniform float uRadius;
varying vec2 vLocal;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  float d = roundedBox(vLocal - uBox.xy, uBox.zw, uRadius);
  float a = (1.0 - smoothstep(-0.12, 0.34, d)) * 0.2 + (1.0 - smoothstep(-0.015, 0.035, d)) * 0.2;
  gl_FragColor = vec4(0.0, 0.0, 0.0, a);
}`;

function perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2);
  const range = 1 / (near - far);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * range, -1, 0, 0, 2 * far * near * range, 0]);
}

function lookAt(eye, target) {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const norm = (a) => {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const z = norm(sub(eye, target));
  const x = norm(cross([0, 1, 0], z));
  const y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
}

function multiply(a, b) {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col += 1) {
    for (let row = 0; row < 4; row += 1) {
      let sum = 0;
      for (let k = 0; k < 4; k += 1) sum += a[k * 4 + row] * b[col * 4 + k];
      out[col * 4 + row] = sum;
    }
  }
  return out;
}

function rotationY(angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
}

function compile(gl, vertexSource, fragmentSource) {
  const shader = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vertex = shader(gl.VERTEX_SHADER, vertexSource);
  const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) return null;
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * parts: a model's parts (models/kit.js collector). bounds: { centre, radius }
 * to frame. shadow: { centre: [x, z], half: [x, z], radius }, the rounded box
 * in plan the floor shadow is cast from. The canvas can be larger than where the model goes: draw's
 * `frame` is the box to fit it in, as fractions of the canvas ({ x, y, w, h }),
 * so nothing (the floor shadow included) is cut off at the canvas edge.
 * `radius` overrides the bounds radius for one draw (to frame more than the
 * model, a ring round it say). After a draw, project(points) gives where
 * model-space points land on the canvas, in CSS pixels, with their depth (w).
 * Returns { draw({ yaw, elevation, frame, radius }), project(points), dispose() } or null.
 */
export function createTurnRenderer(canvas, parts, bounds, shadowBox = { centre: [0, 0], half: [0.5, 0.5], radius: 0.1 }) {
  let gl = null;
  try {
    gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  } catch {
    gl = null;
  }
  if (!gl) return null;

  const program = compile(gl, MODEL_VERTEX, MODEL_FRAGMENT);
  const shadow = compile(gl, SHADOW_VERTEX, SHADOW_FRAGMENT);
  if (!program || !shadow) return null;

  const attr = { position: gl.getAttribLocation(program, "aPosition"), normal: gl.getAttribLocation(program, "aNormal"), corner: gl.getAttribLocation(shadow, "aCorner") };
  const uniform = {};
  ["uModel", "uViewProj", "uColor", "uAlpha", "uShine", "uSpec", "uGlass", "uEye"].forEach((name) => {
    uniform[name] = gl.getUniformLocation(program, name);
  });
  const shadowUniform = {
    model: gl.getUniformLocation(shadow, "uModel"),
    viewProj: gl.getUniformLocation(shadow, "uViewProj"),
    box: gl.getUniformLocation(shadow, "uBox"),
    radius: gl.getUniformLocation(shadow, "uRadius"),
  };

  const created = [];
  const upload = (target, data) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    created.push(buffer);
    return buffer;
  };
  const meshes = parts.map((part) => ({
    part,
    position: upload(gl.ARRAY_BUFFER, part.positions),
    normal: upload(gl.ARRAY_BUFFER, part.normals),
    index: upload(gl.ELEMENT_ARRAY_BUFFER, part.indices),
    count: part.indices.length,
  }));
  const opaque = meshes.filter((mesh) => !mesh.part.glass);
  const glass = meshes.filter((mesh) => mesh.part.glass);
  // The floor quad reaches past the shadow box by the shadow's soft edge.
  const [sx, sz] = shadowBox.centre;
  const [hx, hz] = shadowBox.half.map((half) => half + 0.6);
  const floor = upload(gl.ARRAY_BUFFER, new Float32Array([sx - hx, sz - hz, sx + hx, sz - hz, sx - hx, sz + hz, sx + hx, sz + hz]));

  function fitCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    return [width, height];
  }

  function drawMesh(mesh) {
    const { part } = mesh;
    gl.uniform3fv(uniform.uColor, part.color);
    gl.uniform1f(uniform.uAlpha, part.alpha);
    gl.uniform1f(uniform.uShine, part.shine);
    gl.uniform1f(uniform.uSpec, part.spec);
    gl.uniform1f(uniform.uGlass, part.glass ? 1 : 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.position);
    gl.vertexAttribPointer(attr.position, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normal);
    gl.vertexAttribPointer(attr.normal, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.index);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  let last = null;

  function draw({ yaw = 0, elevation = 0.3, frame = { x: 0, y: 0, w: 1, h: 1 }, radius = null } = {}) {
    if (gl.isContextLost()) return;
    const [width, height] = fitCanvas();
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const aspect = (frame.w * width) / Math.max(1, frame.h * height);
    const fov = 0.42;
    const fit = aspect < 1 ? 2 * Math.atan(Math.tan(fov / 2) * aspect) : fov;
    const distance = (radius ?? bounds.radius) / Math.sin(fit / 2);
    const target = bounds.centre;
    const eye = [target[0], target[1] + distance * Math.sin(elevation), target[2] + distance * Math.cos(elevation)];
    // Fit the view to the frame box: scale and move it in clip space.
    const toFrame = new Float32Array([frame.w, 0, 0, 0, 0, frame.h, 0, 0, 0, 0, 1, 0, (frame.x + frame.w / 2) * 2 - 1, 1 - (frame.y + frame.h / 2) * 2, 0, 1]);
    const viewProj = multiply(toFrame, multiply(perspective(fov, aspect, distance * 0.3, distance * 2.5), lookAt(eye, target)));
    const model = rotationY(yaw);
    last = { viewProj, yaw, width: canvas.clientWidth, height: canvas.clientHeight };

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    // The floor shadow, under everything.
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.useProgram(shadow);
    gl.uniformMatrix4fv(shadowUniform.model, false, model);
    gl.uniformMatrix4fv(shadowUniform.viewProj, false, viewProj);
    gl.uniform4f(shadowUniform.box, sx, sz, shadowBox.half[0], shadowBox.half[1]);
    gl.uniform1f(shadowUniform.radius, shadowBox.radius);
    gl.bindBuffer(gl.ARRAY_BUFFER, floor);
    gl.enableVertexAttribArray(attr.corner);
    gl.vertexAttribPointer(attr.corner, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.disableVertexAttribArray(attr.corner);

    gl.useProgram(program);
    gl.enableVertexAttribArray(attr.position);
    gl.enableVertexAttribArray(attr.normal);
    gl.uniformMatrix4fv(uniform.uModel, false, model);
    gl.uniformMatrix4fv(uniform.uViewProj, false, viewProj);
    gl.uniform3fv(uniform.uEye, eye);

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    opaque.forEach(drawMesh);

    // Glass last, the farthest tube first, without writing depth.
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    const depthOf = ({ part }) => {
      const [x, y, z] = part.centre;
      const world = [c * x + s * z, y, -s * x + c * z];
      return Math.hypot(world[0] - eye[0], world[1] - eye[1], world[2] - eye[2]);
    };
    gl.depthMask(false);
    glass
      .map((mesh) => [depthOf(mesh), mesh])
      .sort((a, b) => b[0] - a[0])
      .forEach(([, mesh]) => drawMesh(mesh));
    gl.depthMask(true);
    gl.disableVertexAttribArray(attr.position);
    gl.disableVertexAttribArray(attr.normal);
  }

  function project(points) {
    if (!last) return [];
    const m = last.viewProj;
    const c = Math.cos(last.yaw);
    const s = Math.sin(last.yaw);
    return points.map(([x, y, z]) => {
      const wx = c * x + s * z;
      const wz = -s * x + c * z;
      const cx = m[0] * wx + m[4] * y + m[8] * wz + m[12];
      const cy = m[1] * wx + m[5] * y + m[9] * wz + m[13];
      const cw = m[3] * wx + m[7] * y + m[11] * wz + m[15];
      return { x: ((cx / cw + 1) / 2) * last.width, y: ((1 - cy / cw) / 2) * last.height, w: cw };
    });
  }

  function dispose() {
    // The context is kept (a remount reuses it); only what was made is freed.
    created.forEach((buffer) => gl.deleteBuffer(buffer));
    gl.deleteProgram(program);
    gl.deleteProgram(shadow);
  }

  return { draw, project, dispose };
}
