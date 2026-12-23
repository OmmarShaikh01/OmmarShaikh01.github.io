import type { ComponentType } from "react";
import {
  BLOCKS,
  MONOLITH,
  SIGNAL,
  SIGNAL_HIGH,
  STACK,
  STEPS,
  type Tile,
} from "../components/tiles.ts";
import About from "./About.tsx";
import SideProjects from "./SideProjects.tsx";
import Socials from "./Socials.tsx";
import TechStack from "./TechStack.tsx";
import WorkExperience from "./WorkExperience.tsx";

export type Section = {
  slug: string;
  label: string;
  /* Width of the label in em, for type that is as long as its edge. */
  length: number;
  /* The sign that the wall makes in the hero, and in the page header if it is different there. */
  tiles: readonly Tile[];
  cutout?: readonly Tile[];
  Content: ComponentType;
};

/* Menu order. Each slug has an HTML file with the same name in the project root. */
export const SECTIONS: Section[] = [
  { slug: "about", label: "About", length: 2.8, tiles: MONOLITH, Content: About },
  { slug: "tech-stack", label: "Tech Stack", length: 5, tiles: STACK, Content: TechStack },
  { slug: "work-experience", label: "Work Experience", length: 7.8, tiles: STEPS, Content: WorkExperience },
  { slug: "side-projects", label: "Side Projects", length: 6.05, tiles: BLOCKS, Content: SideProjects },
  {
    slug: "socials",
    label: "Socials",
    length: 3.35,
    tiles: SIGNAL,
    cutout: SIGNAL_HIGH,
    Content: Socials,
  },
];
