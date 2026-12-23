import type { RefObject } from "react";
import { SECTIONS } from "../sections/index.ts";

type MenuProps = {
  list: RefObject<HTMLUListElement | null>;
  /* Gets the item that has hover or focus, or nothing. */
  onPoint: (item?: number) => void;
  /* The sections are on this page. */
  onPage: boolean;
};

export default function Menu({ list, onPoint, onPage }: MenuProps) {
  return (
    <nav aria-label="Sections">
      <ul ref={list} onPointerLeave={() => onPoint()} onBlur={() => onPoint()}>
        {SECTIONS.map(({ slug, label }, i) => (
          <li key={slug} onPointerEnter={() => onPoint(i)} onFocus={() => onPoint(i)}>
            <a href={onPage ? `#${slug}` : `/${slug}`} className="link-invert">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
