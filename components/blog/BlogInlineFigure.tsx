import Image from "next/image";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import type { BlogInlineImage } from "@/lib/types";

export function BlogInlineFigure({
  image,
  priority = false,
}: {
  image: BlogInlineImage;
  priority?: boolean;
}) {
  return (
    <figure
      data-blog-inline-figure
      className="relative my-8 overflow-hidden border border-gold/20 bg-panel sm:my-10"
    >
      <DossierCorners className="inset-2 text-gold/35 sm:inset-3" />
      <div className="relative aspect-video w-full sm:aspect-16/10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 720px"
          priority={priority}
          className="object-cover"
        />
      </div>
    </figure>
  );
}
