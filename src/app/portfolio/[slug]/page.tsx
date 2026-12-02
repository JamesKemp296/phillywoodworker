import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PieceGallery } from "@/components/PieceGallery";
import { categories, getPiece, pieceDate, portfolioPieces } from "@/content/pieces";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return portfolioPieces.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return {};

  return pageMetadata({
    title: piece.title,
    description: piece.summary,
    path: `/portfolio/${piece.slug}`,
    image: piece.images[0],
  });
}

export default function PiecePage({ params }: PageProps<"/portfolio/[slug]">) {
  return (
    <article className="mx-auto max-w-7xl px-6 pb-24 pt-10 lg:px-10">
      <Link href="/portfolio" className="text-sm text-muted transition-colors hover:text-wood">
        <span aria-hidden="true">←</span> Portfolio
      </Link>

      <Suspense fallback={<PieceFallback />}>
        <PieceContent params={params} />
      </Suspense>
    </article>
  );
}

async function PieceContent({
  params,
}: Pick<PageProps<"/portfolio/[slug]">, "params">) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();

  const [lead] = piece.images;
  const specs = [
    ["Category", categories[piece.category]],
    ["Wood", piece.wood],
    ["Finish", piece.finish],
    ["Dimensions", piece.dimensions],
    ["Year", pieceDate(piece)],
  ].filter((spec): spec is [string, string] => Boolean(spec[1]));

  const index = portfolioPieces.findIndex((p) => p.slug === piece.slug);
  const next = portfolioPieces[(index + 1) % portfolioPieces.length];

  return (
    <>
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-6">
          <Image
            src={lead.src}
            alt={lead.alt}
            placeholder="blur"
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="h-auto w-full"
          />
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{piece.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{piece.summary}</p>

          <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
            {specs.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 space-y-4 leading-relaxed text-ink/90">
            {piece.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {next.slug !== piece.slug && (
            <Link
              href={`/portfolio/${next.slug}`}
              className="mt-12 inline-block text-sm text-muted transition-colors hover:text-wood"
            >
              Next: {next.title} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>

      {piece.images.length > 1 && <PieceGallery images={piece.images} title={piece.title} />}
    </>
  );
}

function PieceFallback() {
  return (
    <div
      className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
      aria-hidden="true"
    >
      <div className="aspect-3/4 animate-pulse bg-line" />
      <div className="space-y-4 pt-2">
        <div className="h-10 w-2/3 animate-pulse bg-line" />
        <div className="h-5 w-full animate-pulse bg-line" />
        <div className="h-5 w-4/5 animate-pulse bg-line" />
      </div>
    </div>
  );
}
