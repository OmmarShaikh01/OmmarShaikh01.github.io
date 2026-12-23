import type { CSSProperties } from "react";
import type { Tile } from "./tiles.ts";

export default function TileArt({ tiles }: { tiles: readonly Tile[] }) {
  return tiles.map(([left, top, width, height], i) => (
    <div
      key={i}
      className="tile"
      style={
        {
          "--i": i,
          left: `${left}%`,
          top: `${top}%`,
          width: `${width}%`,
          height: `${height}%`,
        } as CSSProperties
      }
    />
  ));
}
