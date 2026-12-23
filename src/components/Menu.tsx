import { SECTIONS } from "../sections/index.ts";

/* `onPoint` gets the item that has hover or focus, or nothing. */
export default function Menu({ onPoint }: { onPoint: (item?: number) => void }) {
  return (
    <nav aria-label="Sections">
      <ul
        className="grid h-full auto-rows-fr border-t-2 border-black"
        onPointerLeave={() => onPoint()}
        onBlur={() => onPoint()}
      >
        {SECTIONS.map(({ slug, label }, i) => (
          <li
            key={slug}
            className="border-b-2 border-black"
            onPointerEnter={() => onPoint(i)}
            onFocus={() => onPoint(i)}
          >
            <a
              href={`/${slug}`}
              className="flex h-full min-h-[max(3rem,6dvh)] items-center text-[clamp(1.25rem,2.4vw,3.5rem)] leading-none font-bold tracking-tight link-invert hover:pl-3 focus-visible:pl-3 portrait:text-[clamp(1.25rem,4vw,3.5rem)] landscape:min-h-0"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
