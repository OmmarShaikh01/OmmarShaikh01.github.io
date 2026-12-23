type ListProps = { items: readonly string[] };

export function Points({ items }: ListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="max-w-[70ch] list-[square] space-y-3 pl-5 text-lg leading-snug">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Tags({ items }: ListProps) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-1 text-lg font-bold">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
