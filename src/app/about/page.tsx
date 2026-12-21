import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { CutList } from "@/components/CutList";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const portraitAlt =
  "Planing a board at the bench in the basement shop, with Disston posters on the wall";

export const metadata = pageMetadata({
  title: "About",
  description: `${site.name} is a furniture shop run by one person in ${site.location}, building chairs, tables, and casework by hand.`,
  path: "/about",
  image: { src: portrait, alt: portraitAlt },
});

export default function AboutPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-16 sm:pt-20 lg:grid-cols-2 lg:gap-20 lg:px-10">
      <div className="relative aspect-3/4 overflow-hidden rounded bg-sage-light lg:sticky lg:top-28 lg:self-start">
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
        <p className="font-mono text-xs text-clay">{site.location}</p>
        <h1 className="mt-3 font-display text-5xl font-medium tracking-tight sm:text-6xl">
          About me
        </h1>

        <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/90">
          <p>
            I&apos;m James Kemp, a chair and furniture maker working out of a basement shop in
            South Philadelphia. My day job is software engineering, but I spend the rest of the
            time building chairs, benches, shelves, and other miscellaneous projects with hand
            tools and traditional joinery.
          </p>
          <p>
            I got my start at{" "}
            <a
              href="https://www.philadelphiafurnitureworkshop.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-clay/40 underline-offset-4 transition-colors hover:text-clay"
            >
              Philadelphia Furniture Workshop
            </a>{" "}
            in Germantown in 2025. I built my first stool there and immediately became hooked on
            woodworking. Another pivotal influence in my journey is Chris Schwarz of Lost Art
            Press. Most of my chair designs are inspired by his work as I build my own style.
          </p>
          <p>
            Every piece here was handmade by me. If you&apos;re interested in a commission or just
            want to talk shop, get in touch.
          </p>
        </div>

        <CutList
          title="Get in touch"
          className="mt-10"
          items={[
            [
              "Email",
              <a
                key="email"
                href={`mailto:${site.email}`}
                className="underline decoration-clay/40 underline-offset-4 transition-colors hover:text-clay"
              >
                {site.email}
              </a>,
            ],
            [
              "Instagram",
              <a
                key="instagram"
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-clay/40 underline-offset-4 transition-colors hover:text-clay"
              >
                {site.instagramHandle}
              </a>,
            ],
            ["Shop", site.location],
          ]}
        />
      </div>
    </section>
  );
}
