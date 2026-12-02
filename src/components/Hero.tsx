import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/hero.jpg";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative h-[78svh] min-h-[480px] w-full overflow-hidden bg-ink">
      <Image
        src={hero}
        alt="The Benjamin Franklin Parkway looking toward City Hall, with the Washington Monument in the foreground and the Philadelphia skyline beyond"
        fill
        loading="eager"
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-black/10" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 lg:px-10 lg:pb-24">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          {site.tagline}
        </h1>
        <div className="mt-8">
          <Link
            href="/portfolio"
            className="inline-block border border-white/80 px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-white hover:text-ink"
          >
            View the portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
