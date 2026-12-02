import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PieceCard } from "@/components/PieceCard";
import { featuredPieces } from "@/content/pieces";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood">{site.location}</p>
        <p className="mt-5 text-2xl leading-relaxed text-ink sm:text-3xl sm:leading-relaxed">
          Chairs, shelves, and casework built with hand tools, traditional joinery, and natural
          finishes.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="flex items-end justify-between border-b border-line pb-4">
          <h2 className="text-2xl font-semibold tracking-tight">Recent work</h2>
          <Link href="/portfolio" className="text-sm text-muted transition-colors hover:text-wood">
            View all <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPieces.map((piece) => (
            <PieceCard
              key={piece.slug}
              piece={piece}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      </section>
    </>
  );
}
