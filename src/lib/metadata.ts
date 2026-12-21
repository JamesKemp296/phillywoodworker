import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import hero from "@/assets/pieces/irish-peasant-chair/finished-with-bench.jpeg";
import { site } from "@/content/site";

type PageMetadataInput = {
  title?: string;
  description?: string;
  path: string;
  image?: { src: StaticImageData; alt: string };
};

export function pageMetadata({
  title,
  description = site.description,
  path,
  image = {
    src: hero,
    alt: "A green Irish peasant chair beside a yellow spindle bench against a brick wall",
  },
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: title ? `${title} · ${site.name}` : site.name,
      description,
      images: [
        {
          url: image.src.src,
          width: image.src.width,
          height: image.src.height,
          alt: image.alt,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}
