import { useEffect } from "react";
import { SECTIONS } from "../sections/index.ts";
import Footer from "./Footer.tsx";
import { Heading } from "./Row.tsx";

/* Phones only: all sections below the hero, on one page. */
export default function LongPage() {
  /* The browser looked for the address fragment before the sections existed. */
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <Heading value="h3">
      <div className="long">
        {SECTIONS.map(({ slug, label, Content }) => (
          <section key={slug} id={slug} aria-labelledby={`${slug}-title`}>
            <header className="wall">
              <h2 id={`${slug}-title`}>{label}</h2>
              <a href="#top" className="control link-invert">
                Top
              </a>
            </header>
            <Content />
          </section>
        ))}
        <Footer />
      </div>
    </Heading>
  );
}
