"use client";

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { BlogInlineFigure } from "@/components/blog/BlogInlineFigure";
import type { BlogInlineImage } from "@/lib/types";

type ProseImageContextValue = {
  images: readonly BlogInlineImage[];
};

const ProseImageContext = createContext<ProseImageContextValue | null>(null);

/** Pure: image after every 2nd prose paragraph (1-based even counts). */
export function proseImageAt(
  images: readonly BlogInlineImage[],
  proseIndex: number,
): BlogInlineImage | null {
  if ((proseIndex + 1) % 2 !== 0) return null;
  return images[Math.floor(proseIndex / 2)] ?? null;
}

export function BlogProseImageProvider({
  images,
  children,
}: {
  images: readonly BlogInlineImage[];
  children: ReactNode;
}) {
  const value = useMemo(
    () => ({ images: images ?? [] }),
    [images],
  );

  return (
    <ProseImageContext.Provider value={value}>
      {children}
    </ProseImageContext.Provider>
  );
}

export function useBlogProseImages() {
  const ctx = useContext(ProseImageContext);
  if (!ctx) {
    throw new Error(
      "useBlogProseImages must be used within BlogProseImageProvider",
    );
  }
  return ctx;
}

/** Renders one prose paragraph; image placement is deterministic from `index`. */
export function BlogProse({
  text,
  index,
  className = "text-base leading-relaxed text-muted",
  rich,
}: {
  text: string;
  /** Absolute 0-based prose index across the article. */
  index: number;
  className?: string;
  rich?: (text: string) => ReactNode;
}) {
  const { images } = useBlogProseImages();
  const image = proseImageAt(images, index);
  const content = rich ? rich(text) : text;

  return (
    <div>
      <p className={className}>{content}</p>
      {image ? (
        <BlogInlineFigure image={image} priority={index === 1} />
      ) : null}
    </div>
  );
}
