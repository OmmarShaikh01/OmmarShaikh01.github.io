import { useEffect, useRef, useState } from "react";
import silhouette from "../assets/silhouette.png";
import { debris, drawBody, trace } from "./figure.ts";

/* Spread of the debris at rest, and in each frame of the glitch. */
const SPREAD = [1, 2, 0.4, 3];

export default function Figure() {
  const body = useRef<HTMLDivElement>(null);
  const [pieces, setPieces] = useState<string[]>([]);

  useEffect(() => {
    const box = body.current!;
    const image = new Image();
    const observer = new ResizeObserver(() => {
      const outline = trace(image, box.clientWidth, box.clientHeight);
      box
        .querySelectorAll("canvas")
        .forEach((canvas, frame) => drawBody(canvas, outline, devicePixelRatio, frame));
      setPieces(SPREAD.map((spread) => debris(outline, spread)));
    });
    image.src = silhouette;
    image.decode().then(() => observer.observe(box));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={body} className="body" aria-hidden="true">
        {SPREAD.map((_, frame) => (
          <canvas key={frame} data-frame={frame} />
        ))}
      </div>
      <svg className="debris" shapeRendering="crispEdges" aria-hidden="true">
        {pieces.map((d, frame) => (
          <path key={frame} data-frame={frame} d={d} />
        ))}
      </svg>
    </>
  );
}
