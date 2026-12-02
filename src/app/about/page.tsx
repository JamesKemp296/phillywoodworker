import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const portraitAlt =
  "Planing a board at the bench in the basement shop, with Disston posters on the wall";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.name} is a one-person furniture shop in ${site.location}, building chairs, tables, and casework by hand.`,
  path: "/about",
  image: { src: portrait, alt: portraitAlt },
});

export default function AboutPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 sm:pt-20 lg:grid-cols-2 lg:gap-20 lg:px-10">
      <div className="relative aspect-3/4 overflow-hidden bg-line lg:sticky lg:top-28 lg:self-start">
        <Image
          src={portrait}
          alt={portraitAlt}
          fill
          placeholder="blur"
          loading="eager"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="origin-bottom scale-110 object-cover object-bottom"
        />
      </div>

      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-wood">{site.location}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">About</h1>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/90">
          <p>
            I&apos;m a chair and furniture maker working out of a basement shop in South
            Philadelphia. My day job is software engineering, but the rest of the time I build
            chairs, tables, and bookcases with hand tools and traditional joinery.
          </p>
          <p>
            I got my start at Philadelphia Furniture Workshop in Germantown in 2025. I built my
            first stool there and immediately became hooked. Chris Schwarz of Lost Art Press is a
            huge inspiration, and most of my chair designs start from his work as I build my own
            style.
          </p>
          <p>
            Every piece here was handmade by me. If you&apos;re interested in a commission or just
            want to talk shop, get in touch.
          </p>
        </div>

        <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
          <div className="flex justify-between gap-6 py-3">
            <dt className="text-muted">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="text-ink transition-colors hover:text-wood">
                {site.email}
              </a>
            </dd>
          </div>
          <div className="flex justify-between gap-6 py-3">
            <dt className="text-muted">Instagram</dt>
            <dd>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink transition-colors hover:text-wood"
              >
                {site.instagramHandle}
              </a>
            </dd>
          </div>
          <div className="flex justify-between gap-6 py-3">
            <dt className="text-muted">Shop</dt>
            <dd className="text-ink">{site.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
