/* The wall is 16 tiles. Every picture on the site is an arrangement of the same 16.
   A tile is [x, y, width, height], in % of the box that holds the picture. */
export type Tile = readonly [x: number, y: number, width: number, height: number];

const COUNT = 16;

/* The signs use this part of the box. The rest is room for the name and the menu. */
const LEFT = 12;
const WIDTH = 84;

const arrange = (tile: (i: number) => Tile): readonly Tile[] =>
  Array.from({ length: COUNT }, (_, i) => tile(i));

/* Rest state: the wall breaks. To the right, tiles get thinner and gaps get wider.
   Tiles end on the rows of the menu (20%) or halfway between them. */
export const BREACH: readonly Tile[] = [
  [0, 0, 8, 20],
  [10, 0, 5, 40],
  [17, 0, 3.2, 10],
  [23.2, 0, 2.1, 60],
  [29.8, 0, 1.4, 20],
  [37.6, 0, 0.9, 40],
  [47.6, 0, 0.6, 10],
  [61, 0, 0.4, 40],
  [0, 80, 8, 20],
  [10, 60, 5, 40],
  [17, 90, 3.2, 10],
  [23.2, 80, 2.1, 20],
  [29.8, 70, 1.4, 30],
  [37.6, 90, 0.9, 10],
  [47.6, 60, 0.6, 40],
  [61, 80, 0.4, 20],
];

/* About: the letter I. */
export const MONOLITH = arrange((i) => [40 + i * 1.75, 0, 1.75, 100]);

/* Tech Stack: a stack. */
export const STACK = arrange((i) => [LEFT, i * 6.4, WIDTH, 4]);

/* Work Experience: four roles, four steps. */
export const STEPS = arrange((i) => {
  const width = WIDTH / COUNT;
  const height = (Math.floor(i / 4) + 1) * 25;
  return [LEFT + i * width, 100 - height, width, height];
});

/* Side Projects: two projects, two blocks. */
export const BLOCKS = arrange((i) => {
  const width = 4.75;
  const second = i >= COUNT / 2;
  const left = second ? LEFT + WIDTH - COUNT * width : LEFT;
  return [left + i * width, second ? 60 : 0, width, 40];
});

/* Socials: "CQ CQ" in Morse code, the radio call to any station.
   Dash 3 units, dot 1, gap 1, letter gap 3 (1 + space), word gap 7 (1 + slash). */
const signal = (y: number, height: number): readonly Tile[] => {
  const units = { "-": 3, ".": 1, " ": 2, "/": 6 };
  const marks: { x: number; width: number }[] = [];
  let x = 0;
  for (const mark of "-.-. --.-/-.-. --.-" as Iterable<keyof typeof units>) {
    const width = units[mark];
    if (mark === "-" || mark === ".") {
      marks.push({ x, width });
      x += 1;
    }
    x += width;
  }
  const unit = WIDTH / (x - 1);
  return marks.map((mark) => [LEFT + mark.x * unit, y, mark.width * unit, height]);
};

/* In the hero the signal is level with its menu item. On the page it stays clear of the title. */
export const SIGNAL = signal(80, 20);
export const SIGNAL_HIGH = signal(0, 45);
