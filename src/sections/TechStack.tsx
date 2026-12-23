import { Tags } from "../components/Lists.tsx";
import Row from "../components/Row.tsx";
import { CORE_STACK, SKILLS } from "../data/profile.ts";

export default function TechStack() {
  return (
    <>
      <Row title="Core Stack">
        <ul className="flex flex-wrap gap-x-8 text-4xl leading-tight font-bold tracking-tight md:text-5xl">
          {CORE_STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Row>
      {SKILLS.map(({ title, tags }) => (
        <Row key={title} title={title}>
          <Tags items={tags} />
        </Row>
      ))}
    </>
  );
}
