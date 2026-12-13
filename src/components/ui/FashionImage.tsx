import { photoUrl } from "../../lib/images.ts";
import type { ProductImage } from "../../types/product.ts";

interface FashionImageProps {
  image: ProductImage;
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  heightRatio?: number;
}

export function FashionImage({
  image,
  alt,
  sizes,
  priority = false,
  className,
  heightRatio = 4 / 3,
}: FashionImageProps) {
  const src = photoUrl(image.photoId, 1400, heightRatio);
  const srcSet = [480, 800, 1200, 1600]
    .map((width) => `${photoUrl(image.photoId, width, heightRatio)} ${width}w`)
    .join(", ");

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt ?? image.alt}
      width={1200}
      height={Math.round(1200 * heightRatio)}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
