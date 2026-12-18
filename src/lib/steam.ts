/* ---------------------------------------------------------------------------
 * Steam: warm water vapour drawn by a small WebGL fragment shader.
 *
 * Procedural, no assets: value noise → fractional Brownian motion (fbm),
 * domain-warped, in three layers that drift at different scales and speeds
 * so the vapour has depth and never visibly repeats. Output is premultiplied
 * alpha on a transparent canvas, so whatever lies beneath shows through
 * wherever the vapour is thin.
 *
 * Two scroll-linked inputs (set by the hero timeline, Hero.tsx):
 *   cover 0 → 1  vapour rises from the basin (lower right), spreads right to
 *                left and upwards, and thickens until it fills the screen
 *                (fully opaque at 1, so the section change beneath is hidden)
 *   clear 0 → 1  it lifts and thins from the bottom up, drifting upwards,
 *                until nothing is left
 * Time adds only a slow ambient drift while the visitor pauses; how much
 * vapour there is always follows the scroll.
 *
 * Rendered at a fraction of the screen resolution (the vapour is soft, so
 * this is invisible) and with one octave fewer on small screens. The loop
 * only runs while vapour is on screen.
 * ------------------------------------------------------------------------- */

export type SteamInput = { cover: number; clear: number };

const VERTEX = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const fragment = (octaves: number) => `
// Full precision where the device has it: at half precision (many phones)
// the noise hash rounds off, and patches of vapour blink as it drifts.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform float uCover;
uniform float uClear;
uniform vec2 uSrc;
uniform float uScale;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < ${octaves}; i++) {
    v += a * noise(p);
    p = m * p;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;          // 0..1, y up
  float aspect = uRes.x / uRes.y;
  // Noise space: on narrow screens a finer scale, so curls stay curl-sized.
  vec2 p = vec2(uv.x * aspect, uv.y) * uScale;
  float t = uTime;

  // Upward drift: a slow ambient rise, plus more as the scroll carries the
  // vapour through and away.
  float rise = t * 0.03 + uCover * 0.55 + uClear * 0.9;

  // Domain warp: soft, irregular curls rather than round puffs.
  vec2 q = vec2(
    fbm(p * 1.2 + vec2(0.0, -rise) + t * 0.008),
    fbm(p * 1.2 + vec2(5.2, 1.3 - rise) - t * 0.006)
  );
  vec2 w = p + 0.6 * q;

  // Three layers, each its own scale and speed.
  float l1 = fbm(w * 1.1 + vec2(-t * 0.010, -rise * 0.8));
  float l2 = fbm(w * 3.0 + vec2(t * 0.016, -rise * 1.35) + 3.1);
  float l3 = fbm(w * 0.55 + vec2(t * 0.004, -rise * 0.5) + 7.7);
  float dens = l1 * 0.55 + l2 * 0.3 + l3 * 0.3;

  // Coverage: an uneven front growing from the basin. It reaches upwards
  // faster than sideways at first (vapour rises), then sweeps right to left.
  float grow = pow(uCover, 1.15);
  vec2 d = (uv - uSrc) * vec2(aspect * 0.78, 0.62);
  float dist = length(d) * (0.75 + 0.55 * l3) + (l1 - 0.5) * 0.18;
  float reach = grow * (aspect * 1.1 + 0.8);
  float front = 1.0 - smoothstep(reach * 0.45, reach + 0.08, dist);

  // Wisps: dense curls stay, thin air between them stays clear. They
  // strengthen with coverage, then merge into one body of vapour; as it
  // clears, the body breaks back into wisps.
  float wisp = smoothstep(0.36, 0.72, dens);
  float strength = mix(0.72, 0.95, smoothstep(0.1, 0.65, uCover));
  float fill = smoothstep(0.66, 1.0, uCover) * (1.0 - smoothstep(0.0, 0.55, uClear));
  float a = front * mix(wisp * strength, 1.0, fill);

  // Clearing: lifts from the bottom up along an uneven edge.
  float lift = uv.y * 0.7 + (dens - 0.5) * 0.7 + 0.15;
  float edge = uClear * 1.8 - 0.22;
  a *= 1.0 - smoothstep(lift - 0.22, lift + 0.22, edge);

  // Warm ivory and cream: deeper, warmer folds where it is thin, bright
  // billows where it is dense.
  vec3 fold = vec3(0.89, 0.83, 0.745);
  vec3 cream = vec3(0.952, 0.918, 0.858);
  vec3 bright = vec3(1.0, 0.99, 0.965);
  vec3 col = mix(fold, cream, smoothstep(0.3, 0.68, dens));
  col = mix(col, bright, smoothstep(0.55, 0.95, l2 * 0.7 + l1 * 0.5));

  a = clamp(a, 0.0, 1.0);
  gl_FragColor = vec4(col * a, a);
}
`;

export type Steam = {
  /** Call after changing the input: draws, and keeps drawing while visible. */
  wake: () => void;
  dispose: () => void;
};

/** Where the vapour starts: the warm water in the basin (hero-3). */
const SOURCE_DESKTOP: [number, number] = [0.74, 0.1];
const SOURCE_PHONE: [number, number] = [0.6, 0.08];

export function createSteam(canvas: HTMLCanvasElement, input: SteamInput): Steam | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const phone = window.matchMedia("(max-width: 720px)").matches;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };
  const vs = compile(gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl.FRAGMENT_SHADER, fragment(phone ? 4 : 5));
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle covering the screen.
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uCover = gl.getUniformLocation(program, "uCover");
  const uClear = gl.getUniformLocation(program, "uClear");
  const uSrc = gl.getUniformLocation(program, "uSrc");
  gl.uniform2f(uSrc, ...(phone ? SOURCE_PHONE : SOURCE_DESKTOP));
  gl.uniform1f(gl.getUniformLocation(program, "uScale"), phone ? 1.8 : 1.0);
  gl.clearColor(0, 0, 0, 0);

  // A fraction of the screen's pixels; the canvas is stretched by CSS.
  // On phones the browser bar slides in and out while scrolling, changing
  // the height by a little: the canvas keeps its size (and the vapour its
  // shape) through that, so nothing jumps or blanks mid-scroll. A new width
  // (turning the phone) or a large change sizes it afresh.
  const scale = Math.min(window.devicePixelRatio || 1, 1) * (phone ? 0.35 : 0.5);
  let sizedW = 0;
  let sizedH = 0;
  const resize = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw === sizedW && sizedH && Math.abs(vh - sizedH) < sizedH * 0.2) return false;
    sizedW = vw;
    sizedH = vh;
    const w = Math.max(1, Math.round(vw * scale));
    const h = Math.max(1, Math.round(vh * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
    return true;
  };
  resize();

  const started = performance.now();
  let frame = 0;
  let lost = false;
  const visible = () => input.cover > 0.001 && input.clear < 0.999;

  const draw = () => {
    frame = 0;
    if (lost) return;
    const on = visible();
    canvas.style.visibility = on ? "visible" : "hidden";
    if (!on) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      return;
    }
    gl.uniform1f(uTime, (performance.now() - started) / 1000);
    gl.uniform1f(uCover, input.cover);
    gl.uniform1f(uClear, input.clear);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Keep the ambient drift going while vapour is on screen.
    frame = requestAnimationFrame(draw);
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  const onResize = () => {
    // A resized canvas is blank until drawn: draw at once, not a frame later.
    if (!resize()) return;
    cancelAnimationFrame(frame);
    draw();
  };
  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    canvas.style.visibility = "hidden";
  };
  window.addEventListener("resize", onResize);
  canvas.addEventListener("webglcontextlost", onLost);
  wake();

  return {
    wake,
    dispose: () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.clear(gl.COLOR_BUFFER_BIT);
      // The context itself is released with the canvas. (Losing it here
      // would break a remount on the same canvas, e.g. React StrictMode.)
    },
  };
}
