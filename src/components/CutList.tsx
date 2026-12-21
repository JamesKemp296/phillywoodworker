import type { ReactNode } from "react";

export function CutList({
  title = "Specs",
  items,
  className = "",
}: {
  title?: string;
  items: [label: string, value: ReactNode][];
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded border border-forest bg-sage-light/50 font-mono text-sm ${className}`}
    >
      <h2 className="bg-forest px-5 py-2.5 font-display text-lg font-medium tracking-tight text-paper">
        {title}
      </h2>
      <dl className="space-y-2.5 px-5 py-4">
        {items.map(([label, value]) => (
          <div key={label} className="flex items-baseline gap-3">
            <dt className="flex flex-1 items-baseline gap-3 text-forest after:min-w-6 after:flex-1 after:border-b after:border-dotted after:border-forest/40 after:content-['']">
              {label}
            </dt>
            <dd className="max-w-[65%] text-right text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
