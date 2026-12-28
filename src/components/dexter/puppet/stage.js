// Dexter as a live puppet, with an optional pair of stage curtains.
//
// Nothing about Dexter is redrawn. There is one picture (his own "hello"
// pose, DEXTER_PUPPET in src/data/dexter.js) and every movement bends or
// shifts its own pixels: the arm turns at his elbow, the head at his neck, the
// irises slide inside his eyes, and a blink pulls down his own eyelid and
// lashes. At rest the picture is exactly the original.
//
// It draws only while something moves, then stops until the next blink,
// glance or pointer move, so a page left open costs nothing.

const ART = 1254; // the source picture is ART × ART; all points below are in it
const HEAD = [712, 400]; // the point `x`, `y` place on the stage
const NODES = 6; // springs down each curtain edge, so the hem swings after the top

const COMMON = `#version 300 es
precision highp float;
`;

const FRAME_MASK = `
uniform vec4 uFrame; // x, y, w, h in css px
uniform float uRadius;
float frameMask(vec2 c) {
  vec2 h = uFrame.zw * .5;
  vec2 d = abs(c - uFrame.xy - h) - h + uRadius;
  float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - uRadius;
  return 1. - smoothstep(-.5, .5, s);
}
`;

const EDGES = `
uniform float uL[${NODES}];
uniform float uR[${NODES}];
float edgeAt(float a, float b, float c, float d, float t) { // Catmull-Rom
  return .5 * (2. * b + (c - a) * t + (2. * a - 5. * b + 4. * c - d) * t * t + (3. * b - a - 3. * c + d) * t * t * t);
}
float leftEdge(float v) {
  float f = clamp(v, 0., 1.) * ${NODES - 1}.; int i = int(min(floor(f), ${NODES - 2}.));
  return edgeAt(uL[max(i - 1, 0)], uL[i], uL[i + 1], uL[min(i + 2, ${NODES - 1})], f - float(i));
}
float rightEdge(float v) {
  float f = clamp(v, 0., 1.) * ${NODES - 1}.; int i = int(min(floor(f), ${NODES - 2}.));
  return edgeAt(uR[max(i - 1, 0)], uR[i], uR[i + 1], uR[min(i + 2, ${NODES - 1})], f - float(i));
}
`;

// Behind the curtain he (and his hat) sits in its shadow and inside the frame; in
// front he is only cut off where the frame ends below him.
const PLACE = `
uniform float uBehind;
vec4 place(vec4 col, vec2 c) {
  vec2 st = (c - uFrame.xy) / uFrame.zw;
  float near = min(st.x - leftEdge(st.y), rightEdge(st.y) - st.x);
  float shade = mix(.42, 1., smoothstep(-.02, .13, near)) * mix(.55, 1., smoothstep(.1, .34, st.y));
  col.rgb *= mix(1., shade, uBehind);
  return col * mix(1. - smoothstep(-.5, .5, c.y - uFrame.y - uFrame.w), frameMask(c), uBehind);
}
`;

const DEXTER_VERTEX = `${COMMON}
in vec2 aP;
uniform vec2 uRes, uPos, uTurn;
uniform float uSize, uRot, uRoll, uArm, uWrist, uDrop;
out vec2 vS;
out vec2 vC;
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void main() {
  vec2 p = aP;
  // His raised arm: everything left of the gap between hand and face, and the
  // forearm below it. Hand first (at the wrist), then the arm (at the elbow).
  float edge = mix(mix(350., 434., smoothstep(540., 600., aP.y)), 288., smoothstep(745., 812., aP.y));
  float arm = 1. - smoothstep(edge, edge + 42., aP.x);
  float hand = arm * (1. - smoothstep(800., 880., aP.y));
  p = mix(p, turn(uWrist) * (p - vec2(205., 850.)) + vec2(205., 850.), hand);
  float fore = arm * (1. - smoothstep(1000., 1180., aP.y));
  p = mix(p, turn(uArm * fore) * (p - vec2(175., 1190.)) + vec2(175., 1190.), step(.001, fore));
  p.y += uDrop * arm * (1. - .9 * smoothstep(900., 1250., aP.y));
  // Head: tilts at the neck; a turn moves the middle of the face more than the
  // outline, which reads as the head turning.
  float head = (1. - smoothstep(690., 800., aP.y)) * smoothstep(437., 470., aP.x);
  vec2 f = (aP - vec2(715., 420.)) / vec2(185., 240.);
  p += uTurn * (exp(-dot(f, f)) * 1.15 - .15) * head;
  p = mix(p, turn(uRoll * head) * (p - vec2(735., 770.)) + vec2(735., 770.), step(.001, head));
  vS = aP;
  vC = turn(uRot) * (p - vec2(${HEAD[0]}., ${HEAD[1]}.)) * (uSize / ${ART}.) + uPos;
  gl_Position = vec4(vC / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const DEXTER_FRAGMENT = `${COMMON}
in vec2 vS;
in vec2 vC;
uniform sampler2D uTex;
uniform float uLod, uJaw, uBrow, uBlink;
uniform vec2 uGaze;
${FRAME_MASK}
${EDGES}
${PLACE}
out vec4 o;
vec4 art(vec2 p) { return textureLod(uTex, p / ${ART}., uLod); }
// One eye. c: centre of the corners, r: half width, rise above and below them.
vec4 eye(vec4 base, vec2 p, vec2 c, vec3 r, float tilt, vec2 iris, vec2 whiteA, vec2 whiteB) {
  float t = (p.x - c.x) / r.x;
  if (abs(t) >= 1.) return base;
  float k = sqrt(1. - t * t), mid = c.y + tilt * (p.x - c.x);
  float top = mid - r.y * k, low = mid + r.z * k;
  if (p.y < top - 8. || p.y > low) return base;
  vec4 col = base;
  if (p.y > top) {
    vec4 white = mix(art(whiteA), art(whiteB), smoothstep(whiteA.x, whiteB.x, p.x));
    white.rgb *= mix(.84, 1., smoothstep(top, top + 10., p.y));
    col = mix(col, white, 1. - smoothstep(23., 25.5, distance(p, iris)));
    col = mix(col, art(p - uGaze), 1. - smoothstep(21.6, 23.2, distance(p - uGaze, iris)));
    col = mix(base, col, min(length(uGaze), 1.)); // looking ahead = untouched
  }
  float lid = mix(top, low + 2., uBlink), up = lid - p.y;
  if (uBlink > .01 && up > 0.) // his own lashes, then his own lid stretched above them
    col = art(vec2(p.x, up < 6. ? top - up : top - 6. - 7. * clamp((up - 6.) / max(lid - top, 1.), 0., 1.)));
  return col;
}
void main() {
  vec2 p = vS;
  // Eyebrows
  vec2 a = (p - vec2(603., 284.)) / vec2(82., 40.), b = (p - vec2(784., 268.)) / vec2(82., 40.);
  p.y += uBrow * (exp(-dot(a, a) * 1.6) + exp(-dot(b, b) * 1.6));
  // Jaw: from just under the top teeth down to the chin
  float line = 513.5 - .147 * (p.x - 724.), m = (p.x - 724.) / 92., bow = sqrt(max(1. - m * m, 0.));
  float jaw = smoothstep(line + 34. * bow, line + 60. * bow + 14., p.y) * (1. - smoothstep(700., 768., p.y));
  p.y -= uJaw * jaw * smoothstep(545., 625., p.x) * (1. - smoothstep(835., 905., p.x));
  vec4 col = art(p);
  col = eye(col, p, vec2(623., 386.), vec3(39.5, 31., 17.), 0., vec2(630., 379.), vec2(600., 380.), vec2(656., 379.));
  col = eye(col, p, vec2(785.5, 369.), vec3(39., 30., 18.), -.077, vec2(783., 364.), vec2(756., 368.), vec2(812., 362.));
  o = place(col, vC);
}`;

// A festival hat: its own picture on top of his, moving with his head.
const HAT_VERTEX = `${COMMON}
in vec2 aP; // 0..1 across the hat's picture
uniform vec4 uBox; // where that picture lies on Dexter's: x, y, w, h
uniform vec2 uRes, uPos, uTurn;
uniform float uSize, uRot, uRoll;
out vec2 vU;
out vec2 vC;
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void main() {
  // The top of the head turns about a quarter as far as the middle of the face.
  vec2 p = uBox.xy + aP * uBox.zw + uTurn * .26 - vec2(735., 770.);
  p = turn(uRoll) * p + vec2(735., 770.);
  vU = aP;
  vC = turn(uRot) * (p - vec2(${HEAD[0]}., ${HEAD[1]}.)) * (uSize / ${ART}.) + uPos;
  gl_Position = vec4(vC / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const HAT_FRAGMENT = `${COMMON}
in vec2 vU;
in vec2 vC;
uniform sampler2D uTex;
${FRAME_MASK}
${EDGES}
${PLACE}
out vec4 o;
void main() { o = place(texture(uTex, vU), vC); }`;

const CURTAIN_VERTEX = `${COMMON}
in vec2 aP; // u: wall to centre, v: rail to hem
uniform vec2 uRes;
uniform vec4 uFrame;
uniform float uSide;
${EDGES}
out vec2 vU;
out vec2 vC;
out float vPhase, vGather;
void main() {
  float wall = uSide < .5 ? -.05 : 1.05;
  float e = uSide < .5 ? leftEdge(aP.y) : rightEdge(aP.y);
  vPhase = aP.x * 5. * 6.2832 + sin(aP.y * 3.1 + uSide * 2.) * .5 + uSide * 1.3;
  vGather = clamp(abs(e - wall) / .56, 0., 1.);
  vec2 st = vec2(mix(wall, e, aP.x) + .006 * sin(vPhase) * aP.y, aP.y * (1.004 + .012 * cos(vPhase)));
  vU = aP;
  vC = uFrame.xy + st * uFrame.zw;
  gl_Position = vec4(vC / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const CLOTH = `
vec3 velvet(float phase, float depth) {
  float n = -sin(phase) * depth;
  float lit = clamp((n * .45 + .9) / sqrt(1. + n * n), 0., 1.);
  float ridge = .5 + .5 * cos(phase);
  vec3 c = mix(vec3(.24, .0, .025), vec3(.72, .0, .06), smoothstep(.15, 1., lit * (.45 + .55 * ridge)));
  return c + vec3(.95, .33, .36) * pow(lit * ridge, 6.) * .2;
}
`;

const CURTAIN_FRAGMENT = `${COMMON}
in vec2 vU;
in vec2 vC;
in float vPhase, vGather;
${FRAME_MASK}
${CLOTH}
out vec4 o;
void main() {
  vec3 c = velvet(vPhase, mix(1.7, .85, vGather));
  c *= mix(.5, 1., smoothstep(.1, .36, vU.y)) * mix(1., .8, smoothstep(.7, 1., vU.y));
  float trim = smoothstep(.945, .955, vU.x) * (1. - smoothstep(.985, .995, vU.x));
  c = mix(c, vec3(1., .86, .87) * (.62 + .38 * smoothstep(.1, .4, vU.y)), trim * .92);
  o = vec4(c, 1.) * frameMask(vC);
}`;

const VALANCE_VERTEX = `${COMMON}
in vec2 aP;
uniform vec2 uRes;
uniform vec4 uFrame;
out vec2 vU;
out vec2 vC;
void main() {
  vU = aP;
  vC = uFrame.xy + vec2(aP.x, aP.y * .3) * uFrame.zw;
  gl_Position = vec4(vC / uRes * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
}`;

const VALANCE_FRAGMENT = `${COMMON}
in vec2 vU;
in vec2 vC;
${FRAME_MASK}
${CLOTH}
out vec4 o;
void main() {
  float swag = abs(sin(vU.x * 3.14159 * 4.));
  float hem = .36 + .3 * sqrt(swag);
  float px = 3.3 / uFrame.w, d = hem - vU.y;
  float inside = smoothstep(-px * .5, px * .5, d);
  float shadow = (1. - inside) * .42 * (1. - smoothstep(0., .22, -d));
  vec3 c = velvet((vU.x * 4. + .5) * 6.2832 + (vU.y - .2) * 1.4 * cos(vU.x * 3.14159 * 4.), 1.);
  c *= mix(1.08, .82, vU.y / hem);
  c = mix(c, vec3(1., .88, .89), smoothstep(px * 1.5, px * 2., d) * (1. - smoothstep(px * 4., px * 4.6, d)) * .95);
  o = vec4(c * inside, inside + shadow) * frameMask(vC);
}`;

// Where he stands, in shares of the frame (x, y of his head; size against the
// frame's height). `gap` parts the curtains around his face, `open` draws them.
const POSES = {
  hidden: { x: 0.52, y: 1.55, size: 1.45, rot: 0.1, gap: 0, open: 0, drop: 620 },
  eyes: { x: 0.5, y: 0.66, size: 1.95, rot: 0.06, gap: 0.24, open: 0, drop: 620 },
  peek: { x: 0.51, y: 0.63, size: 2.0, rot: -0.09, gap: 0.38, open: 0, drop: 620 },
  lean: { x: 0.5, y: 0.6, size: 2.12, rot: -0.03, gap: 0.45, open: 0, drop: 620 },
  // The entrance: drop below the stage while the curtains open, then pop up in front.
  duck: { x: 0.56, y: 1.6, size: 1.6, rot: 0.06, gap: 0.35, open: 1, drop: 0 },
  out: { x: 0.585, y: 0.12, size: 1.6, rot: 0, gap: 0.35, open: 1, drop: 0 },
  // Without curtains: standing behind an edge (the chat window).
  below: { x: 0.56, y: 1.62, size: 1.42, rot: 0.06, gap: 0, open: 1, drop: 0 },
  greet: { x: 0.56, y: 0.47, size: 1.42, rot: 0, gap: 0, open: 1, drop: 0 },
  stand: { x: 0.5, y: 0.47, size: 1.42, rot: 0, gap: 0, open: 1, drop: 620 },
  // The picture exactly as it is, filling a square frame.
  picture: { x: HEAD[0] / ART, y: HEAD[1] / ART, size: 1, rot: 0, gap: 0, open: 1, drop: 0 },
};

// [stiffness, damping]; low damping overshoots a little, like a living thing.
const SPRINGS = {
  x: [150, 17], y: [150, 15], size: [150, 17], rot: [110, 13], drop: [120, 17],
  roll: [70, 11], turnX: [80, 14], turnY: [80, 14], gazeX: [420, 34], gazeY: [420, 34],
  brow: [170, 16], think: [60, 14],
};

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

function compile(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "shader");
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, "aP");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "program");
  const at = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i += 1) {
    const { name } = gl.getActiveUniform(program, i);
    at[name.replace("[0]", "")] = gl.getUniformLocation(program, name);
  }
  return { program, at };
}

function grid(gl, columns, rows, scale) {
  const points = [];
  const index = [];
  for (let r = 0; r <= rows; r += 1) for (let c = 0; c <= columns; c += 1) points.push((c / columns) * scale, (r / rows) * scale);
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < columns; c += 1) {
      const a = r * (columns + 1) + c;
      index.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
    }
  }
  const array = gl.createVertexArray();
  gl.bindVertexArray(array);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
  return { array, count: index.length };
}

async function loadPicture(src) {
  const response = await fetch(src);
  if (!response.ok) throw new Error(`${src}: ${response.status}`);
  return createImageBitmap(await response.blob(), { premultiplyAlpha: "premultiply" });
}

function texture(gl, image) {
  const made = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return made;
}

/**
 * Sets the stage on a canvas. `frame` is the visible window inside the canvas
 * in css px ({ x, y, w, h, radius }); the canvas may be bigger, so Dexter can
 * rise out of it. `hat` is an optional festival hat ({ src, box }, with the
 * box in the picture's 1254 px space). Runs in a worker (stage.worker.js), so it touches no page
 * globals. Throws when WebGL 2 is missing: the still picture is shown then.
 */
export async function createDexterStage(canvas, { src, width, height, frame, density = 1, curtain = true, hat = null, pose = "hidden" }) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) throw new Error("WebGL 2 is not available");
  // Without its hat he still goes on.
  const [image, hatImage] = await Promise.all([loadPicture(src), hat ? loadPicture(hat.src).catch(() => null) : null]);
  const dexter = compile(gl, DEXTER_VERTEX, DEXTER_FRAGMENT);
  const wear = hatImage ? compile(gl, HAT_VERTEX, HAT_FRAGMENT) : null;
  const cloth = curtain ? compile(gl, CURTAIN_VERTEX, CURTAIN_FRAGMENT) : null;
  const valance = curtain ? compile(gl, VALANCE_VERTEX, VALANCE_FRAGMENT) : null;

  const body = grid(gl, 60, 60, ART);
  const sheet = curtain ? grid(gl, 60, 20, 1) : null;
  const brim = wear ? grid(gl, 1, 1, 1) : null;
  const picture = texture(gl, image);
  const hatPicture = wear ? texture(gl, hatImage) : null;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let ratio = 0; // canvas pixels per unit of `width`
  const setRatio = (value) => {
    ratio = value;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  setRatio(clamp(density, 2, 3));

  const target = { ...POSES[pose], roll: 0, turnX: 0, turnY: 0, gazeX: 0, gazeY: 0, brow: 0, think: 0 };
  const now = { ...target };
  const speed = Object.fromEntries(Object.keys(SPRINGS).map((key) => [key, 0]));
  const left = Array.from({ length: NODES }, () => ({ at: 0.53, speed: 0 }));
  const right = Array.from({ length: NODES }, () => ({ at: 0.47, speed: 0 }));

  let clock = 0; // seconds of animation, so a stopped stage resumes where it was
  let last = 0;
  let raf = 0;
  let front = false;
  let paused = false;
  let dead = false;
  let blinkAt = -1;
  let waveFrom = -1;
  let waveTo = -1;
  let talkFrom = -1;
  let talkTo = -1;
  let thinking = false;
  let jaw = 0;

  function curtainTarget(side, node) {
    const v = node / (NODES - 1);
    const around = 0.22 + 0.78 * Math.exp(-(((v - 0.6) / 0.34) ** 2)); // parted most at his face
    const shut = side < 0 ? 0.53 : 0.47;
    const parted = 0.5 + side * target.gap * around;
    const peek = target.gap > 0 ? (side < 0 ? Math.min(shut, parted) : Math.max(shut, parted)) : shut;
    const tied = 0.115 - 0.05 * Math.exp(-(((v - 0.62) / 0.2) ** 2)); // drawn back and tied
    return peek + ((side < 0 ? tied : 1 - tied) - peek) * target.open;
  }

  function step(dt) {
    let busy = false;
    for (const [key, [stiffness, damping]] of Object.entries(SPRINGS)) {
      speed[key] += (stiffness * (target[key] - now[key]) - damping * speed[key]) * dt;
      now[key] += speed[key] * dt;
      const size = key === "drop" ? 400 : key.startsWith("turn") || key.startsWith("gaze") ? 12 : 1;
      if (Math.abs(target[key] - now[key]) > 0.0015 * size || Math.abs(speed[key]) > 0.012 * size) busy = true;
    }
    if (curtain) {
      [[left, -1], [right, 1]].forEach(([edge, side]) => {
        edge.forEach((node, index) => {
          const goal = curtainTarget(side, index);
          const stiffness = 170 - index * 18; // the hem follows late and swings longer
          node.speed += (stiffness * (goal - node.at) - (15 - index * 1.4) * node.speed) * dt;
          node.at += node.speed * dt;
          if (Math.abs(goal - node.at) > 0.0012 || Math.abs(node.speed) > 0.008) busy = true;
        });
      });
    }
    return busy;
  }

  function draw() {
    const waving = clock < waveTo;
    const talking = clock < talkTo;
    const w = clock - waveFrom;
    const ease = waving ? clamp(w / 0.25, 0, 1) * clamp((waveTo - clock) / 0.3, 0, 1) : 0;
    const swing = Math.sin(w * 13.2);
    const t = clock - talkFrom;
    const syllables = Math.max(0, Math.sin(t * 17) * 0.55 + Math.sin(t * 10.3 + 1) * 0.45);
    jaw += ((talking ? syllables * 21 - 9 : 0) - jaw) * 0.45;
    const b = blinkAt < 0 ? 9 : clock - blinkAt;
    const blink = b < 0.07 ? b / 0.07 : b < 0.11 ? 1 : b < 0.24 ? 1 - (b - 0.11) / 0.13 : 0;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const roll = now.roll + ease * swing * 0.018 + now.think * 0.07;
    const turnX = now.turnX + now.think * 12;
    const turnY = now.turnY - now.think * 10 + (talking ? Math.sin(t * 5.1) * 3 : 0);
    const px = (now.size * frame.h * ratio) / image.width;
    const edges = (at) => {
      gl.uniform1fv(at.uL, left.map((node) => node.at));
      gl.uniform1fv(at.uR, right.map((node) => node.at));
    };
    const shared = (at) => {
      gl.uniform2f(at.uRes, width, height);
      gl.uniform4f(at.uFrame, frame.x, frame.y, frame.w, frame.h);
      if (at.uRadius) gl.uniform1f(at.uRadius, frame.radius ?? 0);
    };

    const stand = ({ program, at }) => {
      gl.useProgram(program);
      shared(at);
      edges(at);
      gl.uniform2f(at.uPos, frame.x + now.x * frame.w, frame.y + now.y * frame.h);
      gl.uniform1f(at.uSize, now.size * frame.h);
      gl.uniform1f(at.uRot, now.rot);
      gl.uniform1f(at.uRoll, roll);
      gl.uniform2f(at.uTurn, turnX, turnY);
      gl.uniform1f(at.uBehind, curtain && !front ? 1 : 0);
    };

    const paintDexter = () => {
      const { at } = dexter;
      stand(dexter);
      gl.bindTexture(gl.TEXTURE_2D, picture);
      gl.uniform1f(at.uArm, ease * (swing * 0.12 - 0.075));
      gl.uniform1f(at.uWrist, ease * Math.sin(w * 13.2 - 0.75) * 0.2);
      gl.uniform1f(at.uDrop, now.drop);
      gl.uniform1f(at.uLod, Math.max(0, -Math.log2(px) - 0.35));
      gl.uniform1f(at.uJaw, jaw);
      gl.uniform1f(at.uBrow, now.brow * 11 + now.think * 7);
      gl.uniform1f(at.uBlink, blink);
      gl.uniform2f(at.uGaze, now.gazeX + now.think * 9, now.gazeY - now.think * 7);
      gl.bindVertexArray(body.array);
      gl.drawElements(gl.TRIANGLES, body.count, gl.UNSIGNED_SHORT, 0);
      if (!wear) return;
      stand(wear);
      gl.uniform4f(wear.at.uBox, ...hat.box);
      gl.bindTexture(gl.TEXTURE_2D, hatPicture);
      gl.bindVertexArray(brim.array);
      gl.drawElements(gl.TRIANGLES, brim.count, gl.UNSIGNED_SHORT, 0);
    };

    if (!front) paintDexter();
    if (curtain) {
      gl.useProgram(cloth.program);
      shared(cloth.at);
      edges(cloth.at);
      gl.bindVertexArray(sheet.array);
      for (const side of [1, 0]) {
        gl.uniform1f(cloth.at.uSide, side);
        gl.drawElements(gl.TRIANGLES, sheet.count, gl.UNSIGNED_SHORT, 0);
      }
      gl.useProgram(valance.program);
      shared(valance.at);
      gl.drawElements(gl.TRIANGLES, sheet.count, gl.UNSIGNED_SHORT, 0);
    }
    if (front) paintDexter();
    api.onHead?.(roll, turnX, turnY);
    return waving || talking || blink > 0 || Math.abs(jaw) > 0.2;
  }

  function tick(time) {
    raf = 0;
    if (dead || paused) return;
    const passed = last ? Math.min((time - last) / 1000, 0.05) : 1 / 60;
    last = time;
    clock += passed;
    let busy = false;
    const parts = Math.max(1, Math.round(passed / (1 / 120)));
    for (let i = 0; i < parts; i += 1) busy = step(passed / parts);
    busy = draw() || busy;
    if (busy) raf = requestAnimationFrame(tick);
    else last = 0;
  }

  function wake() {
    if (!raf && !dead && !paused) raf = requestAnimationFrame(tick);
  }

  const api = {
    /** Called on every drawn frame with the head's tilt (radians) and turn (picture px). */
    onHead: null,
    /** Canvas pixels per unit, for a stage shown at changing sizes. Redraws at once. */
    ratio(value) {
      if (dead || Math.abs(value - ratio) < 0.001) return;
      setRatio(value);
      draw();
    },
    /** Move to a named pose (POSES above), optionally with parts of it changed. */
    pose(name, { snap = false, ...changes } = {}) {
      Object.assign(target, POSES[name], changes);
      if (snap) {
        Object.assign(now, target);
        Object.keys(speed).forEach((key) => { speed[key] = 0; });
        [[left, -1], [right, 1]].forEach(([edge, side]) => edge.forEach((node, index) => Object.assign(node, { at: curtainTarget(side, index), speed: 0 })));
      }
      wake();
    },
    /** Step in front of the curtains (and out of the frame), or back behind them. */
    front(value) { front = value; wake(); },
    /** Look somewhere: -1…1 each way from his face. The head follows a little. */
    look(x, y) {
      target.gazeX = clamp(x, -1, 1) * 13;
      target.gazeY = clamp(y, -1, 1) * 7;
      target.turnX = clamp(x, -1, 1) * 17;
      target.turnY = clamp(y, -1, 1) * 11;
      target.roll = clamp(x, -1, 1) * 0.045;
      wake();
    },
    brow(value) { target.brow = value; wake(); },
    blink() { blinkAt = clock; wake(); },
    wave(seconds) { waveFrom = clock; waveTo = clock + seconds; wake(); },
    /** Talk for a while; calling again keeps him talking. */
    talk(seconds) {
      if (clock >= talkTo) talkFrom = clock;
      talkTo = Math.max(talkTo, clock + seconds);
      wake();
    },
    think(value) {
      if (thinking === value) return;
      thinking = value;
      target.think = value ? 1 : 0;
      wake();
    },
    pause(value) {
      paused = value;
      last = 0;
      if (value) { cancelAnimationFrame(raf); raf = 0; } else wake();
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
    },
  };
  api.pose(pose, { snap: true });
  return api;
}
