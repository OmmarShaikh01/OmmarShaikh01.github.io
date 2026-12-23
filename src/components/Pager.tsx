import { SECTIONS } from "../sections/index.ts";

const HOME = { slug: "", label: "Home" };

/* Links to the neighbors in menu order. The hero is before the first and after the last. */
export default function Pager({ slug }: { slug: string }) {
  const i = SECTIONS.findIndex((section) => section.slug === slug);
  const links = [
    { rel: "prev", word: "Previous", to: SECTIONS[i - 1] ?? HOME },
    { rel: "next", word: "Next", to: SECTIONS[i + 1] ?? HOME },
  ];
  return (
    <nav aria-label="Pages" className="my-8 grid grid-cols-2 gap-4 border-y-2 border-black py-2">
      {links.map(({ rel, word, to }) => (
        <a key={rel} href={`/${to.slug}`} rel={rel} className="p-2 link-invert last:text-right">
          <span className="block text-base">{word}</span>
          <span className="block text-2xl leading-tight font-bold md:text-3xl">{to.label}</span>
        </a>
      ))}
    </nav>
  );
}
