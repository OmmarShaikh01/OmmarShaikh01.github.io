import type { ComponentType } from "react";
import About from "./About.tsx";
import SideProjects from "./SideProjects.tsx";
import Socials from "./Socials.tsx";
import TechStack from "./TechStack.tsx";
import WorkExperience from "./WorkExperience.tsx";

export type Section = {
  slug: string;
  label: string;
  Content: ComponentType;
};

/* Menu order. Each slug has an HTML file with the same name in the project root. */
export const SECTIONS: Section[] = [
  { slug: "about", label: "About", Content: About },
  { slug: "tech-stack", label: "Tech Stack", Content: TechStack },
  { slug: "work-experience", label: "Work Experience", Content: WorkExperience },
  { slug: "side-projects", label: "Side Projects", Content: SideProjects },
  { slug: "socials", label: "Socials", Content: Socials },
];
