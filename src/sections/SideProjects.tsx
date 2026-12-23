import { Points, Tags } from "../components/Lists.tsx";
import Row from "../components/Row.tsx";
import { PROJECTS } from "../data/profile.ts";

export default function SideProjects() {
  return PROJECTS.map(({ title, type, points, stack, link }) => (
    <Row
      key={title}
      title={title}
      note={
        <>
          <p className="mt-2">{type}</p>
          {link && (
            <a
              href={link}
              className="mt-4 inline-block border-2 border-black px-3 py-2 leading-none font-bold link-invert"
            >
              View Project
            </a>
          )}
        </>
      }
    >
      <div className="space-y-6">
        <Points items={points} />
        <Tags items={stack} />
      </div>
    </Row>
  ));
}
