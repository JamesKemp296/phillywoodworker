import type { ReactNode } from "react";

export function CutList({
  title,
  items,
  className = "",
}: {
  title?: string;
  items: [label: string, value: ReactNode][];
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded border-t-4 border-forest bg-sage-light/70 px-5 py-4 font-mono text-sm ${className}`}>
      {title && <p className="mb-3 text-xs text-muted">{title}</p>}
      <dl className="space-y-2.5">
        {items.map(([label, value]) => (
          <div key={label} className="flex items-baseline gap-3">
            <dt className="flex flex-1 items-baseline gap-3 text-muted after:min-w-6 after:flex-1 after:border-b after:border-dotted after:border-muted/60 after:content-['']">
              {label}
            </dt>
            <dd className="max-w-[65%] text-right text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
