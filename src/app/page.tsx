import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PieceCard } from "@/components/PieceCard";
import { RulerRule } from "@/components/RulerRule";
import { featuredPieces, galleryImages } from "@/content/pieces";

const benchPhotos = galleryImages
  .filter((image) => image.category === "process")
  .filter((image, i, all) => all.findIndex((other) => other.pieceSlug === image.pieceSlug) === i)
  .slice(0, 6);

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:px-10">
        <div className="space-y-1 font-mono text-xs text-muted lg:col-span-3 lg:pt-3">
          <p>Since 2025</p>
          <p>Hand tools</p>
          <p>Traditional joinery</p>
        </div>
        <p className="font-display text-3xl leading-snug tracking-tight text-ink sm:text-4xl sm:leading-snug lg:col-span-9">
          Chairs, benches, shelves, and other furniture, built with{" "}
          <em className="text-clay">hand tools</em> and traditional joinery.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="flex items-end justify-between gap-6 pb-3">
          <h2 className="font-display text-3xl font-medium tracking-tight">Recent work</h2>
          <Link
            href="/portfolio"
            className="font-mono text-xs text-muted transition-colors hover:text-clay"
          >
            View all <span aria-hidden="true">→</span>
          </Link>
        </div>
        <RulerRule />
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

      <section className="bg-forest text-paper">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-3">
            <div>
              <p className="font-mono text-xs text-sage">Work in progress</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight">
                From the bench
              </h2>
            </div>
            <Link
              href="/gallery"
              className="font-mono text-xs text-sage-light transition-colors hover:text-ochre"
            >
              Shop &amp; process photos
            </Link>
          </div>
          <RulerRule className="text-sage/50" />
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {benchPhotos.map((image) => (
              <li key={image.src.src}>
                <Link
                  href={image.inPortfolio ? `/portfolio/${image.pieceSlug}` : "/gallery"}
                  className="group block"
                >
                  <div className="relative aspect-square overflow-hidden rounded bg-forest-deep">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="mt-2 font-mono text-xs text-sage transition-colors group-hover:text-ochre">
                    {image.pieceTitle}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
