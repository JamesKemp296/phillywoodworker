import { RulerRule } from "@/components/RulerRule";

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:pt-20 lg:px-10">
      <h1 className="font-display text-5xl font-medium tracking-tight sm:text-6xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      <RulerRule className="mt-10 text-muted/45" />
    </header>
  );
}
