import { CORE_STACK, SKILLS } from "../data/profile.ts";

/* Turns a cut-out picture (PNG with transparency, head and shoulders) into the figure in the tear.
   - Body: black. Words from the tech stack hang from the outline in columns, like a rim of light.
   - Debris: the head breaks into squares at the top right and into lines at the left.
   A photo also shows its own light parts as letters. */

const WORDS = [...CORE_STACK, ...SKILLS.flatMap(({ tags }) => tags)].map((word) => word.toUpperCase());
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

const HEIGHT = 0.75; /* of the figure, as a part of the wall */
const LETTERS = 84; /* in the height of the wall */
const MIN_LETTER = 7; /* px */

/* The rim of light, in letters: on the right and top, on the left, and one falling column in five. */
const RIM = 3.4;
const RIM_LEFT = 1.8;
const FALL = 26;

export type Outline = {
  image: HTMLImageElement;
  width: number;
  height: number;
  letter: number;
  /* Distance to the outline at a point in px, in letters: positive inside, negative outside. */
  depth: (x: number, y: number) => number;
  light: (x: number, y: number) => number;
};

/* The same number for the same input, from 0 to 1. */
const noise = (n: number) => {
  const wave = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return wave - Math.floor(wave);
};

const place = ({ image, width, height }: Pick<Outline, "image" | "width" | "height">) => {
  const h = height * HEIGHT;
  const w = (h * image.naturalWidth) / image.naturalHeight;
  return [(width - w) / 2, height - h, w, h] as const;
};

export function trace(image: HTMLImageElement, width: number, height: number): Outline {
  const letter = Math.max(MIN_LETTER, height / LETTERS);
  const step = letter / 2;
  const cols = Math.ceil(width / step);
  const rows = Math.ceil(height / step);

  const canvas = document.createElement("canvas");
  canvas.width = cols;
  canvas.height = rows;
  const context = canvas.getContext("2d")!;
  context.scale(1 / step, 1 / step);
  context.drawImage(image, ...place({ image, width, height }));
  const { data } = context.getImageData(0, 0, cols, rows);

  /* Two passes over the grid give the distance to the nearest square of the other kind. */
  const inside = Uint8Array.from({ length: cols * rows }, (_, i) => +(data[i * 4 + 3] > 127));
  const distance = new Float32Array(cols * rows).fill(Infinity);
  const pass = (x: number, y: number, back: 1 | -1) => {
    const i = y * cols + x;
    for (const [dx, dy, length] of [
      [-back, 0, 1],
      [0, -back, 1],
      [-back, -back, Math.SQRT2],
      [back, -back, Math.SQRT2],
    ]) {
      const [nx, ny] = [x + dx, y + dy];
      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
      const n = ny * cols + nx;
      const start = inside[n] === inside[i] ? distance[n] : 0;
      distance[i] = Math.min(distance[i], start + length);
    }
  };
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) pass(x, y, 1);
  for (let y = rows - 1; y >= 0; y--) for (let x = cols - 1; x >= 0; x--) pass(x, y, -1);

  const index = (x: number, y: number) =>
    Math.min(rows - 1, Math.max(0, Math.floor(y / step))) * cols +
    Math.min(cols - 1, Math.max(0, Math.floor(x / step)));

  return {
    image,
    width,
    height,
    letter,
    depth: (x, y) => (distance[index(x, y)] / 2) * (inside[index(x, y)] ? 1 : -1),
    light: (x, y) => data[index(x, y) * 4 + 1] / 255,
  };
}

/* `frame` changes the words and keeps the shape. */
export function drawBody(canvas: HTMLCanvasElement, outline: Outline, scale: number, frame: number) {
  const { image, width, height, letter, depth, light } = outline;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext("2d")!;
  context.scale(scale, scale);

  context.drawImage(image, ...place(outline));
  context.globalCompositeOperation = "source-in";
  context.fillRect(0, 0, width, height);
  context.globalCompositeOperation = "source-over";

  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `700 ${letter}px ${FONT}`;
  const pitch = letter * 1.1;
  const line = letter * 0.94;

  for (let column = 0; column * pitch < width; column++) {
    const x = (column + 0.5) * pitch;
    const fall = noise(column) < 0.2 ? FALL * (0.4 + 0.6 * noise(column + 0.5)) : 0;
    let text = "";
    let fallen = 0;
    for (let y = line / 2; y < height; y += line) {
      const d = depth(x, y);
      if (d < 1) {
        /* A column starts with a full word each time it enters the body. */
        const word = Math.floor(noise(column + frame * 100 + y) * WORDS.length);
        text = [...WORDS.slice(word), ...WORDS].join(" ");
        fallen = 0;
        continue;
      }
      const fromLeft = depth(x - letter, y) < depth(x + letter, y);
      const lit = d < (fromLeft ? RIM_LEFT : RIM) || fallen < fall || light(x, y) > noise(x + y * 3);
      if (lit) context.fillText(text[fallen % text.length], x, y);
      fallen++;
    }
  }
}

/* SVG path data. `spread` is how far the pieces go: 1 at rest. */
export function debris({ width, height, letter, depth }: Outline, spread: number) {
  let path = "";
  const rect = (x: number, y: number, w: number, h: number) => {
    path += `M${x.toFixed(1)} ${y.toFixed(1)}h${w.toFixed(1)}v${h.toFixed(1)}h${(-w).toFixed(1)}z`;
  };

  /* The head: from the top of the outline to the first row that is narrower than the row above. */
  const unit = letter / 2;
  const span = (y: number) => {
    let [left, right] = [0, width];
    while (left < width && depth(left, y) < 0) left += unit;
    while (right > left && depth(right, y) < 0) right -= unit;
    return { left, right, wide: right - left };
  };
  let top = 0;
  while (top < height && span(top).wide <= 0) top += unit;
  let ear = top;
  while (ear < height && span(ear + unit * 4).wide >= span(ear).wide) ear += unit;
  const { left, right } = span(ear);
  const radius = (right - left) / 2;
  const center = { x: left + radius, y: top + radius * 1.2 };

  /* Squares on a grid. They get smaller and fewer with the distance from the outline. */
  const size = letter * 0.8;
  for (let row = 0; row * size < height; row++) {
    for (let column = 0; column * size < width; column++) {
      const [x, y] = [(column + 0.5) * size, (row + 0.5) * size];
      const [dx, dy] = [x - center.x, y - center.y];
      const away = Math.hypot(dx, dy);
      if (away > radius * 3) continue;
      const toward = (dx * 0.72 - dy * 0.69) / away;
      const d = depth(x, y);
      const reach = d < 0 ? 5 * spread : 2.6;
      const density = Math.min(1, Math.max(0, (toward - 0.45) * 2.2)) * Math.exp(-Math.abs(d) / reach);
      if (density < 0.08 + 0.75 * noise(column * 17 + row * 71)) continue;
      const side = size * Math.min(1, 0.45 + density * 0.8);
      rect(x - side / 2, y - side / 2, side, side);
    }
  }

  /* Three groups of lines: at the eyes, at the jaw and at the shoulder. */
  for (const [at, count, length] of [
    [center.y - radius * 0.15, 9, 1.6],
    [center.y + radius * 1.05, 6, 0.9],
    [center.y + radius * 2.1, 7, 1.1],
  ]) {
    for (let i = 0; i < count; i++) {
      const y = at + (i - count / 2) * letter * 0.45;
      const bell = 1 - Math.abs((i + 0.5) / count - 0.5) * 1.6;
      const out = radius * length * bell * (0.4 + 0.6 * noise(i + at)) * spread;
      rect(span(y).left - out, y, out * 1.3, Math.max(1, letter * 0.14));
    }
  }
  return path;
}
