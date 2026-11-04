import Image from "next/image";

function isOptimizedLocalPath(src: string) {
  // Static public files only — API media routes use plain <img>.
  return src.startsWith("/images/") && !src.startsWith("//");
}

/**
 * Local `/images/...` paths use next/image optimization.
 * Remote URLs (Vercel Blob, HTTPS uploads) use a plain img so they are not
 * blocked by next/image remotePatterns.
 */
export function BlogImage({
  src,
  alt,
  fill = false,
  priority = false,
  sizes,
  className = "",
  width,
  height,
}: {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  if (!src) {
    return (
      <span
        className={`block bg-dossier-ink/10 ${className}`}
        aria-label={alt || "Missing image"}
      />
    );
  }

  if (isOptimizedLocalPath(src)) {
    if (fill) {
      return (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={className}
        />
      );
    }
    return (
      <Image
        src={src}
        alt={alt}
        width={width ?? 1200}
        height={height ?? 750}
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 h-full w-full ${className}`}
        loading={priority ? "eager" : "lazy"}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
    />
  );
}
