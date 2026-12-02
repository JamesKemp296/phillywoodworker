import { PageHeader } from "@/components/PageHeader";
import { PieceCard } from "@/components/PieceCard";
import { portfolioPieces } from "@/content/pieces";
import { pageMetadata } from "@/lib/metadata";

const intro =
  "Finished pieces from the shop: chairs, tables, and casework, each built by hand in Philadelphia.";

export const metadata = pageMetadata({
  title: "Portfolio",
  description: intro,
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHeader title="Portfolio" intro={intro} />
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioPieces.map((piece) => (
            <PieceCard
              key={piece.slug}
              piece={piece}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      </section>
    </>
  );
}
