import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

/**
 * Home hero: as wide as “RESIDENTIAL PLUMBING”, square so it is not stretched.
 * Height is capped on short screens so it stays clear of the main heading.
 */
export const heroLogoSizeClass =
  "aspect-square h-auto w-[min(100%,22svh)] max-w-full object-left";

export const headerLogoSizeClass = "h-12 w-12 sm:h-14 sm:w-14";

export function HeaderLogo({
  variant = "header",
  className = "",
}: {
  variant?: "header" | "hero";
  className?: string;
}) {
  const sizeClass = variant === "hero" ? heroLogoSizeClass : headerLogoSizeClass;

  return (
    <Link
      href="/"
      className={`pointer-events-auto relative z-80 inline-flex shrink-0 items-center ${focus} ${className}`}
      aria-label={site.name}
    >
      <Image
        src={site.logo}
        alt={site.name}
        width={1080}
        height={1080}
        priority
        sizes={variant === "hero" ? "(max-width: 640px) 56px, 64px" : "(max-width: 640px) 48px, 56px"}
        className={`${sizeClass} object-contain object-left drop-shadow-[0_2px_14px_rgb(198_161_91/0.3)]`}
      />
    </Link>
  );
}
