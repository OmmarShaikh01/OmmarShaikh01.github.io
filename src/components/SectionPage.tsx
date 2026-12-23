import { useCallback, useEffect, useRef, useState } from "react";
import type { Section } from "../sections/index.ts";
import Footer from "./Footer.tsx";
import Glitch from "./Glitch.tsx";
import Pager from "./Pager.tsx";
import { motion } from "./motion.ts";

const INTRO = 4000; /* ms. The text below needs rest: motion stops before 5 s (WCAG 2.2.2). */

export default function SectionPage({ section }: { section: Section }) {
  const { slug, label, Content } = section;
  const [playing, setPlaying] = useState(motion);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setPlaying(false), INTRO);
    return () => clearTimeout(timer);
  }, []);

  /* The figure stands at the right, and the title is at the left. */
  const scene = useCallback(() => {
    const { top, width, height, bottom } = header.current!.getBoundingClientRect();
    return { x: width * 0.72, rule: top + height * 0.45, base: bottom };
  }, []);

  return (
    <main className="page">
      <header
        ref={header}
        className="wall"
        onPointerEnter={() => setPlaying(motion())}
        onPointerLeave={() => setPlaying(false)}
      >
        <Glitch scene={scene} playing={playing} />
        <a href="/" className="control link-invert">
          Back
        </a>
        <h1>{label}</h1>
      </header>
      <Content />
      <Pager slug={slug} />
      <Footer />
    </main>
  );
}
