"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { RulerRule } from "@/components/RulerRule";
import type { PieceImage } from "@/content/pieces";
import { toLightboxSlide } from "@/lib/lightbox";

export function PieceGallery({ images, title }: { images: PieceImage[]; title: string }) {
  const [index, setIndex] = useState(-1);
  const slides = useMemo(
    () => images.map((image) => toLightboxSlide(image, { title, description: image.alt })),
    [images, title],
  );

  return (
    <section className="mt-20" aria-labelledby="piece-photos">
      <h2 id="piece-photos" className="pb-3 font-display text-3xl font-medium tracking-tight">
        Photos
      </h2>
      <RulerRule />
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, i) => (
          <li key={image.src.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded bg-sage-light"
            >
              <Image
                src={image.src}
                alt={image.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full transition duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={slides}
        plugins={[Captions]}
        captions={{ descriptionTextAlign: "center" }}
        controller={{ closeOnBackdropClick: true }}
      />
    </section>
  );
}
