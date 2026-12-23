import { Points, Tags } from "../components/Lists.tsx";
import Row from "../components/Row.tsx";
import { ROLES } from "../data/profile.ts";

export default function WorkExperience() {
  return ROLES.map(({ title, company, location, date, current, points, stack }) => (
    <Row
      key={date}
      title={title}
      note={
        <>
          <p className="mt-2">{company}</p>
          <p>{location}</p>
          <p>{date}</p>
          {current && (
            <p className="mt-2 inline-block bg-black px-2 py-1 leading-none font-bold text-white">
              Current
            </p>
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
