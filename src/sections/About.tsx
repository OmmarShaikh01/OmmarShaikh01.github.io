import { Points } from "../components/Lists.tsx";
import Row from "../components/Row.tsx";
import { ABOUT, EDUCATION, METRICS } from "../data/profile.ts";

export default function About() {
  return (
    <>
      <Row title="Profile">
        <div className="max-w-[60ch] space-y-6 text-xl leading-snug md:text-2xl">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Row>
      <Row title="Numbers">
        <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
          {METRICS.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-lg leading-snug">{label}</dt>
              <dd className="text-6xl lg:text-7xl leading-none font-bold tracking-tighter">{value}</dd>
            </div>
          ))}
        </dl>
      </Row>
      <Row title="Focus Areas">
        <Points items={ABOUT.focus} />
      </Row>
      <Row title="Education">
        <ul className="space-y-3 text-lg leading-snug">
          {EDUCATION.map(({ title, date }) => (
            <li key={title}>
              <strong className="block">{title}</strong>
              {date}
            </li>
          ))}
        </ul>
      </Row>
    </>
  );
}
