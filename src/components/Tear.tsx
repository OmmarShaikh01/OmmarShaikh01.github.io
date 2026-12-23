import type { CSSProperties } from "react";
import { LIGHT } from "../assets/tear.ts";

/* For each strip of light: vertical jump (px of the 2048 px drawing) and intro delay (s). */
const STRIPS = [
  { jump: 120, delay: 0.5 },
  { jump: -190, delay: 0.2 },
  { jump: 240, delay: 0.4 },
  { jump: -150, delay: 0 },
  { jump: 170, delay: 0.3 },
  { jump: -230, delay: 0.1 },
  { jump: 100, delay: 0.6 },
];

/* `pattern` moves the strips. Each menu item starts at a different place in the list of jumps. */
export default function Tear({ pattern }: { pattern?: number }) {
  return (
    <svg className="tear" viewBox="0 0 1152 2048" shapeRendering="crispEdges" aria-hidden="true">
      {LIGHT.map((d, i) => (
        <path
          key={i}
          d={d}
          style={
            {
              "--i": i,
              "--jump": `${STRIPS[i].jump}px`,
              "--delay": `${STRIPS[i].delay}s`,
              transform:
                pattern === undefined
                  ? undefined
                  : `translateY(${STRIPS[(i + pattern) % STRIPS.length].jump}px)`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  );
}
