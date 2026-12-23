import type { RefObject } from "react";
import { SECTIONS } from "../sections/index.ts";

type MenuProps = {
  list: RefObject<HTMLUListElement | null>;
  /* Gets the item that has hover or focus, or nothing. */
  onPoint: (item?: number) => void;
};

export default function Menu({ list, onPoint }: MenuProps) {
  return (
    <nav aria-label="Sections">
      <ul ref={list} onPointerLeave={() => onPoint()} onBlur={() => onPoint()}>
        {SECTIONS.map(({ slug, label }, i) => (
          <li key={slug} onPointerEnter={() => onPoint(i)} onFocus={() => onPoint(i)}>
            <a href={`/${slug}`} className="link-invert">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
