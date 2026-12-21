import Image from "next/image";
import Link from "next/link";
import heroPhoto from "@/assets/pieces/irish-peasant-chair/finished-with-bench.jpeg";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="grid bg-forest text-paper lg:min-h-[78svh] lg:grid-cols-2">
      <div className="relative aspect-square sm:aspect-16/10 lg:order-2 lg:aspect-auto">
        <Image
          src={heroPhoto}
          alt="A green Irish peasant chair beside a yellow spindle bench against a brick wall"
          fill
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[50%_60%]"
        />
        <Link
          href="/portfolio/irish-peasant-chair"
          className="absolute bottom-4 left-4 rounded bg-paper/95 px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:bg-ochre"
        >
          Irish peasant chair &amp; spindle bench
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-12 px-6 py-14 sm:py-16 lg:order-1 lg:py-20 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
        <p className="flex items-center gap-3 font-mono text-xs text-sage">
          <span className="inline-block size-2 bg-ochre" aria-hidden="true" />
          {site.location}
        </p>

        <div>
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-sage-light/80">
            A one-person shop in a South Philly basement, specializing in chairmaking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/portfolio"
            className="inline-block rounded bg-clay px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ochre hover:text-ink"
          >
            See the work
          </Link>
          <Link
            href="/about"
            className="text-sm text-sage-light underline decoration-sage/50 underline-offset-4 transition-colors hover:text-paper hover:decoration-ochre"
          >
            About me
          </Link>
        </div>
      </div>
    </section>
  );
}
