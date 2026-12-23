import { useEffect, useRef, useState, type CSSProperties } from "react";
import { NAME } from "../data/profile.ts";
import { SECTIONS } from "../sections/index.ts";
import Figure from "./Figure.tsx";
import { glitch, GlitchFilters } from "./Glitch.tsx";
import Menu from "./Menu.tsx";
import Tear from "./Tear.tsx";
import TileArt from "./TileArt.tsx";
import { BREACH } from "./tiles.ts";

/* Starts of the glitch bursts after load, ms. The last one stops before 4 s (WCAG 2.2.2). */
const INTRO = [100, 2400, 3500];

export default function Hero() {
  const [active, setActive] = useState<number>();
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => glitch(stage.current!, INTRO), []);

  /* The menu item with hover or focus redraws the wall as its sign. */
  const point = (item?: number) => {
    setActive(item);
    if (item !== undefined) glitch(stage.current!);
  };

  /* The line goes to the middle of that item. */
  const line =
    active === undefined
      ? undefined
      : ({ "--line": `${((active + 0.5) / SECTIONS.length) * 100}%` } as CSSProperties);

  return (
    <main className="hero">
      <div
        ref={stage}
        className="stage stage-hero"
        style={line}
        onPointerEnter={() => glitch(stage.current!)}
      >
        <Tear pattern={active} />
        <div className="field">
          <TileArt tiles={active === undefined ? BREACH : SECTIONS[active].tiles} />
        </div>
        <div className="line" />
        <Figure />
        <h1 className="edge edge-hero">{NAME}</h1>
      </div>
      <Menu onPoint={point} />
      <GlitchFilters />
    </main>
  );
}
