import { useEffect, useRef } from "react";
import { run, type Scene } from "./glitch.ts";

type GlitchProps = {
  /* Measures the page: where the figure stands and where the light ends. */
  scene: () => Scene;
  playing: boolean;
};

export default function Glitch({ scene, playing }: GlitchProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glitch = useRef<ReturnType<typeof run>>(null);
  const measure = useRef(scene);

  useEffect(() => {
    glitch.current = run(canvas.current!, () => measure.current());
    return () => glitch.current!.stop();
  }, []);

  useEffect(() => glitch.current!.play(playing), [playing]);

  useEffect(() => {
    measure.current = scene;
    glitch.current!.point();
  }, [scene]);

  return (
    <canvas
      ref={canvas}
      className="glitch"
      aria-hidden="true"
      onPointerMove={({ clientX, clientY }) => glitch.current!.touch(clientX, clientY)}
    />
  );
}
