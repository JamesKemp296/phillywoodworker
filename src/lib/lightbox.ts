import { getImageProps, type StaticImageData } from "next/image";
import type { SlideImage } from "yet-another-react-lightbox";

export function toLightboxSlide(
  image: { src: StaticImageData; alt: string },
  caption?: { title?: string; description?: string },
): SlideImage {
  const { width, height } = image.src;
  const { props } = getImageProps({ src: image.src, alt: image.alt, sizes: "100vw" });
  const srcSet = props.srcSet?.split(", ").map((entry) => {
    const [src, descriptor] = entry.split(" ");
    const w = Number.parseInt(descriptor, 10);
    return { src, width: w, height: Math.round((w * height) / width) };
  });

  return {
    src: props.src,
    alt: image.alt,
    width,
    height,
    srcSet,
    title: caption?.title,
    description: caption?.description ?? image.alt,
  };
}
