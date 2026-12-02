import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";
import { galleryImages } from "@/content/pieces";
import { pageMetadata } from "@/lib/metadata";

const intro =
  "Every photo from the shop: finished furniture, details, and work in progress. Click any image to view it full size.";

export const metadata = pageMetadata({
  title: "Gallery",
  description: intro,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" intro={intro} />
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <GalleryGrid images={galleryImages} />
      </section>
    </>
  );
}
