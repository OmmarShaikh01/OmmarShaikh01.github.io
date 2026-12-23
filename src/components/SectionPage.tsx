import { useEffect, useRef, type CSSProperties } from "react";
import type { Section } from "../sections/index.ts";
import { glitch, GlitchFilters } from "./Glitch.tsx";
import TileArt from "./TileArt.tsx";

/* The other side of the wall: the sign from the hero is cut out of the black. */
export default function SectionPage({ section }: { section: Section }) {
  const { label, length, tiles, cutout = tiles, Content } = section;
  const stage = useRef<HTMLElement>(null);

  useEffect(() => glitch(stage.current!), []);

  return (
    <main className="page">
      <header
        ref={stage}
        className="stage stage-page"
        style={{ "--length": length } as CSSProperties}
        onPointerEnter={() => glitch(stage.current!)}
      >
        <div className="cutout">
          <TileArt tiles={cutout} />
        </div>
        <h1 className="edge">{label}</h1>
        <a href="/" className="back link-invert">
          Back
        </a>
      </header>
      <Content />
      <GlitchFilters />
    </main>
  );
}
