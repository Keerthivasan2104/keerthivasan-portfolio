export function MetaGrid({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  const visible = items.filter((item) => item.value);
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-1 md:gap-y-4">
      {visible.map((item) => (
        <div key={item.label}>
          <dt className="text-xs text-muted">{item.label}</dt>
          <dd className="mt-1 text-sm leading-snug text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
