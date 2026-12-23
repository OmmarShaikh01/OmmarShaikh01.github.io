import Hero from "./components/Hero.tsx";
import SectionPage from "./components/SectionPage.tsx";
import { SECTIONS } from "./sections/index.ts";

/* `page` is the data-page value in the HTML file. The hero has none. */
export default function App({ page }: { page?: string }) {
  if (!page) return <Hero />;

  const section = SECTIONS.find(({ slug }) => slug === page);
  if (!section) throw new Error(`Unknown page: ${page}`);
  return <SectionPage section={section} />;
}
