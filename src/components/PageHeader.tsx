export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:pt-20 lg:px-10">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  );
}
