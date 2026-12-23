/* One glitch frame cuts the picture into slices, from top to bottom.
   A slice is [height, sideways jump], in % of the picture. Heights add up to 100. */
const FRAMES = [
  [[9, 0], [5, 6], [14, -2], [3, 11], [22, 0], [8, -7], [4, 3], [17, 0], [6, 9], [12, -1]],
  [[16, -3], [4, 8], [11, 0], [19, 4], [2, -14], [13, 0], [9, -5], [3, 12], [23, 0]],
  [[4, 10], [21, 0], [7, -9], [3, 5], [26, 1], [5, -12], [15, 0], [10, 7], [9, -3]],
];

/* A burst is one cut each 80 ms and then rest, 1 s in total. No burst starts while another one
   is active, so no place flashes more than three times per second (WCAG 2.3.1). */
const burst = (cut: (frame: number) => Keyframe): Keyframe[] => [
  ...FRAMES.map((_, i) => ({ ...cut(i + 1), offset: i * 0.08, easing: "steps(1)" })),
  { ...cut(0), offset: FRAMES.length * 0.08 },
  cut(0),
];

/* Frame 0 is the picture at rest. An element with data-frame shows only in that frame. */
export function glitch(picture: HTMLElement, delays = [0]) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || picture.getAnimations().length > 0) return;

  for (const delay of delays) {
    const timing = { delay, duration: 1000 };
    picture.animate(burst((frame) => ({ filter: frame ? `url(#glitch-${frame})` : "none" })), timing);
    picture
      .querySelector(".line")
      ?.animate(burst((frame) => ({ opacity: frame % 2 ? 0 : 1 })), timing);
    for (const element of picture.querySelectorAll<HTMLElement>("[data-frame]"))
      element.animate(burst((frame) => ({ opacity: +(Number(element.dataset.frame) === frame) })), timing);
  }
}

export function GlitchFilters() {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      {FRAMES.map((slices, i) => (
        <filter
          key={i}
          id={`glitch-${i + 1}`}
          x="0"
          y="0"
          width="1"
          height="1"
          primitiveUnits="objectBoundingBox"
          colorInterpolationFilters="sRGB"
        >
          {slices.map(([height, jump], i) => (
            <feOffset
              key={i}
              in="SourceGraphic"
              result={`slice-${i}`}
              x="0"
              y={slices.slice(0, i).reduce((top, [above]) => top + above, 0) / 100}
              width="1"
              height={height / 100}
              dx={jump / 100}
            />
          ))}
          <feMerge>
            {slices.map((_, i) => (
              <feMergeNode key={i} in={`slice-${i}`} />
            ))}
          </feMerge>
        </filter>
      ))}
    </svg>
  );
}
