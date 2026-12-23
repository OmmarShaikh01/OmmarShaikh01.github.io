import type { ReactNode } from "react";

type RowProps = {
  title: string;
  note?: ReactNode;
  children?: ReactNode;
};

/* One ruled row: title in the left 4 columns, content in the right 8. */
export default function Row({ title, note, children }: RowProps) {
  return (
    <section className="grid gap-4 border-t-2 border-black pt-4 pb-10 md:grid-cols-12 md:gap-6">
      <div className="md:col-span-4">
        <h2 className="text-xl leading-tight font-bold">{title}</h2>
        {note}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}
