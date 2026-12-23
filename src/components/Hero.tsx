import { useCallback, useRef, useState } from "react";
import { NAME, PRODUCT, PROJECTS, ROLES } from "../data/profile.ts";
import Glitch from "./Glitch.tsx";
import LongPage from "./LongPage.tsx";
import Menu from "./Menu.tsx";
import { motion } from "./motion.ts";
import { usePhone } from "./phone.ts";

const LINE = 0.46; /* The tear is at this part of the height above the name. */

export default function Hero() {
  const [active, setActive] = useState<number>();
  const [playing, setPlaying] = useState(motion);
  const who = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const phone = usePhone();

  /* The figure stands on the name. A menu item beside the text tears to the left, up to the text. */
  const scene = useCallback(() => {
    const { left, right, top } = who.current!.getBoundingClientRect();
    const start = who.current!.parentElement!.getBoundingClientRect().top;
    const place = { x: (left + right) / 2, rule: start + (top - start) * LINE, base: top };
    if (active === undefined) return place;

    const item = menu.current!.children[active].getBoundingClientRect();
    if (item.left < right) return place;
    return {
      ...place,
      target: { left: item.left, top: item.top, bottom: item.bottom, length: item.left - right },
    };
  }, [active]);

  return (
    <main>
      <div className="hero wall">
        <Glitch scene={scene} playing={playing} />
        <button type="button" className="control link-invert" onClick={() => setPlaying(!playing)}>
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
        <Menu list={menu} onPoint={setActive} onPage={phone} />
      </div>
      {phone && <LongPage />}
    </main>
  );
}
