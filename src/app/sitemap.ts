import type { MetadataRoute } from "next";
import { galleryImages, portfolioPieces } from "@/content/pieces";
import { site } from "@/content/site";

function absolute(path: string) {
  return new URL(path, site.url).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), changeFrequency: "monthly", priority: 1 },
    { url: absolute("/portfolio"), changeFrequency: "monthly", priority: 0.9 },
    {
      url: absolute("/gallery"),
      changeFrequency: "monthly",
      priority: 0.8,
      images: galleryImages.map((image) => absolute(image.src.src)),
    },
    { url: absolute("/about"), changeFrequency: "yearly", priority: 0.7 },
    ...portfolioPieces.map((piece) => ({
      url: absolute(`/portfolio/${piece.slug}`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: piece.images.map((image) => absolute(image.src.src)),
    })),
  ];
}
