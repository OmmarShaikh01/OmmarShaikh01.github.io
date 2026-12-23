import { useCallback, useRef, useState } from "react";
import { NAME, PRODUCT, PROJECTS, ROLES } from "../data/profile.ts";
import Glitch from "./Glitch.tsx";
import Menu from "./Menu.tsx";
import { motion } from "./motion.ts";

const LINE_ITEM = 1; /* The line in the tear continues the rule below this menu item. */

export default function Hero() {
  const [active, setActive] = useState<number>();
  const [playing, setPlaying] = useState(motion);
  const who = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  /* The figure stands on the name. In landscape, its light goes to the menu at the right. */
  const scene = useCallback(() => {
    const { left, right, top } = who.current!.getBoundingClientRect();
    const items = [...menu.current!.children].map((item) => item.getBoundingClientRect());
    const beside = items[0].left > right;
    return {
      x: (left + right) / 2,
      rule: beside ? items[LINE_ITEM].bottom - 2 : top * 0.46,
      base: top,
      side: right,
      end: beside ? items[0].left : innerWidth * 2,
      target: beside && active !== undefined ? items[active] : undefined,
    };
  }, [active]);

  return (
    <main className="hero wall">
      <Glitch scene={scene} playing={playing} />
      <button type="button" className="corner link-invert" onClick={() => setPlaying(!playing)}>
        {playing ? "Pause" : "Play"}
      </button>
      <div ref={who} className="who">
        <h1>{NAME}</h1>
        <p>
          <strong>
            {ROLES[0].title}, <a href={PROJECTS[0].link}>{ROLES[0].company}</a>
          </strong>
          <span>{PRODUCT}.</span>
        </p>
      </div>
      <Menu list={menu} onPoint={setActive} />
    </main>
  );
}
