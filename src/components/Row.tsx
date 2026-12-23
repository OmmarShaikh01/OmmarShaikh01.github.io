import { createContext, useContext, type ReactNode } from "react";

/* Row titles go one level down where a section title is above them. */
export const Heading = createContext<"h2" | "h3">("h2");

type RowProps = {
  title: string;
  note?: ReactNode;
  children?: ReactNode;
};

/* One ruled row: title in the left 4 columns, content in the right 8. */
export default function Row({ title, note, children }: RowProps) {
  const Title = useContext(Heading);
  return (
    <section className="grid gap-4 border-t-2 border-black pt-4 pb-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4">
        <Title className="text-xl leading-tight font-bold">{title}</Title>
        {note}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}
