import silhouette from "../assets/silhouette.png";
import fragment from "./glitch.glsl?raw";

const FRAME = 50; /* ms */
const CUT = 100; /* ms */
const BURST = 3 * CUT;
const CALM = 2400; /* ms between automatic bursts, on average */
const GAP = 1000; /* ms. One burst per second at most: no more than three flashes (WCAG 2.3.1). */
const PULL = 150; /* ms until a menu item is torn */
const TOUCH = 300; /* ms. The next touch must wait: a pointer that shakes must not make flashes. */
const STILL = 3600; /* ms. The picture for visitors who turn motion off. */

const RULE = 2; /* CSS px, height of the line in the tear */
const GRAIN = 850; /* canvas px. The figure is higher than this, if the screen has the pixels. */
const FIELD = 448; /* px, height of the distance map */
const CORE = 0.225; /* The line of the tear crosses the figure at this part of its height, */
const BUST = 0.36; /* and the text starts this part below the line. */

/* Triangle that covers the canvas. */
const vertex = `#version 300 es
void main() {
  gl_Position = vec4(vec2(gl_VertexID % 2, gl_VertexID / 2) * 4.0 - 1.0, 0.0, 1.0);
}`;

/* CSS px in the window. */
export type Scene = {
  x: number; /* middle of the figure */
  rule: number; /* bottom of the line in the tear */
  base: number; /* top of the text below the figure */
  /* Menu item with the pointer, and the length of its tear to the left. */
  target?: { left: number; top: number; bottom: number; length: number };
};

/* For each pixel, the distance to the outline of the picture. Only the shape counts. */
function distances(image: HTMLImageElement) {
  const height = FIELD;
  const width = Math.round((height * image.naturalWidth) / image.naturalHeight);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const count = width * height;
  const inside = new Uint8Array(count).map((_, i) => +(data[i * 4 + 3] > 127));
  const distance = new Float32Array(count).fill(height);
  const compare = (i: number, near: number, step: number) => {
    const d = (inside[near] === inside[i] ? distance[near] : 0) + step;
    if (d < distance[i]) distance[i] = d;
  };

  /* Two passes in opposite directions, each from the neighbors that are already complete. */
  for (const way of [1, -1])
    for (let row = 0; row < height; row++)
      for (let column = 0; column < width; column++) {
        const i = way > 0 ? row * width + column : count - 1 - row * width - column;
        if (column > 0) compare(i, i - way, 1);
        if (row === 0) continue;
        compare(i, i - way * width, 1);
        if (column > 0) compare(i, i - way * (width + 1), Math.SQRT2);
        if (column < width - 1) compare(i, i - way * (width - 1), Math.SQRT2);
      }

  const values = distance.map((d, i) => 127.5 + ((inside[i] ? d : -d) / height) * 510);
  return { width, height, pixels: new Uint8Array(new Uint8ClampedArray(values).buffer) };
}

/* Compiles the shader. Returns a function that draws one picture. */
function painter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const logs = gl.getAttachedShaders(program)!.map((shader) => gl.getShaderInfoLog(shader));
    console.error("The glitch shader failed.", ...logs);
    return; /* The page works without the picture. */
  }
  gl.useProgram(program);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const load = (width: number, height: number, pixels: Uint8Array) =>
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, width, height, 0, gl.RED, gl.UNSIGNED_BYTE, pixels);
  load(1, 1, new Uint8Array(1));

  const places = new Map<string, WebGLUniformLocation | null>();
  const set = (name: string, ...values: number[]) => {
    if (!places.has(name)) places.set(name, gl.getUniformLocation(program, name));
    gl[`uniform${values.length as 1 | 2 | 3 | 4}fv`](places.get(name)!, values);
  };

  return {
    load,
    draw(uniforms: Record<string, number[]>) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      for (const [name, values] of Object.entries(uniforms)) set(name, ...values);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/* Runs the glitch in a canvas. `scene` measures the page. */
export function run(canvas: HTMLCanvasElement, scene: () => Scene) {
  const paint = painter(canvas);
  let shape = 1; /* width of the figure for a height of 1 */
  let playing = false;
  let clock = STILL;
  let drawn = 0;
  let before = 0;
  let request = 0;
  let burst = { start: 0, count: 0 };
  let pulled = 0;
  let touched = { x: 0, y: 0, time: -TOUCH, count: 0 };
  let visible = true;
  /* The scene, and the canvas position at the same moment: the page can scroll after this. */
  const measure = () => {
    const { left, top } = canvas.getBoundingClientRect();
    return { ...scene(), left, top };
  };
  let place = measure();

  const draw = () => {
    const { left, top } = place;
    const k = canvas.width / canvas.clientWidth;
    const x = (place.x - left) * k;
    const rule = (place.rule - top) * k;
    const base = (place.base - top) * k;
    const tall = (base - rule) / BUST;
    const line = Math.max(1, Math.floor(RULE * k));
    const { target } = place;
    const age = clock - burst.start;
    const cutting = playing && age < BURST;
    paint?.draw({
      size: [canvas.width, canvas.height],
      box: [x - (tall * shape) / 2, rule - tall * CORE, tall * shape, tall],
      rule: [Math.round(rule) - line, line],
      base: [base],
      aim: target
        ? [
            (target.left - left) * k,
            (target.top - top) * k,
            (target.bottom - top) * k,
            target.length * k * (playing ? Math.min(1, (clock - pulled) / PULL) : 1),
          ]
        : [0, 0, 0, 0],
      hand: [
        touched.x * k,
        touched.y * k,
        +(playing && clock - touched.time < TOUCH),
        touched.count,
      ],
      time: [clock / 1000],
      cut: [burst.count * 10 + (cutting ? Math.floor(age / CUT) : 5)],
      burst: [+cutting],
    });
  };

  const start = () => {
    if (clock - burst.start >= GAP || burst.count === 0)
      burst = { start: clock, count: burst.count + 1 };
  };

  const tick = (now: number) => {
    request = requestAnimationFrame(tick);
    clock += Math.min(now - before, 2 * FRAME);
    before = now;
    if (!visible || Math.floor(clock / FRAME) === drawn) return;
    drawn = Math.floor(clock / FRAME);
    /* The pause between two bursts changes, so that they do not look like a machine. It starts
       again at each touch: bursts and touches together are too many flashes. */
    const last = Math.max(burst.start, touched.time);
    if (clock - last > CALM * (0.6 + 0.8 * ((burst.count * 0.618) % 1))) start();
    draw();
  };

  /* No drawing while the visitor reads below the picture. */
  const screen = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  screen.observe(canvas);

  const observer = new ResizeObserver(() => {
    place = measure();
    /* One canvas pixel is a whole number of screen pixels, so that the lines stay sharp. */
    const tall = ((place.base - place.rule) / BUST) * devicePixelRatio;
    const scale = devicePixelRatio / Math.max(1, Math.floor(tall / GRAIN));
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    draw();
  });
  observer.observe(canvas);

  const image = new Image();
  image.src = silhouette;
  image.decode().then(() => {
    const { width, height, pixels } = distances(image);
    shape = width / height;
    paint?.load(width, height, pixels);
    draw();
  });

  return {
    play(on: boolean) {
      cancelAnimationFrame(request);
      if (on && burst.count === 0) {
        clock = 0;
        start();
      }
      playing = on;
      if (!on) return draw();
      before = performance.now();
      request = requestAnimationFrame(tick);
    },
    /* The pointer went to another menu item. */
    point() {
      const last = place.target;
      place = measure();
      if (place.target && place.target.top !== last?.top) {
        pulled = clock;
        start();
      }
      if (!playing) draw();
    },
    touch(x: number, y: number) {
      if (clock - touched.time < TOUCH || clock - burst.start < BURST) return;
      const { left, top } = canvas.getBoundingClientRect();
      touched = { x: x - left, y: y - top, time: clock, count: touched.count + 1 };
    },
    stop() {
      cancelAnimationFrame(request);
      observer.disconnect();
      screen.disconnect();
    },
  };
}
