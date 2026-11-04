import type { BlogInlineImage } from "@/lib/types";

/** Shared mid-article images so managed posts look like static field notes. */
const WATER_HEATER_INLINE: readonly BlogInlineImage[] = [
  {
    src: "/images/blog/popping-rumbling/01-flush.jpg",
    alt: "Water heater flushing maintenance",
  },
  {
    src: "/images/blog/popping-rumbling/02-expansion.jpg",
    alt: "Expansion tank near a residential water heater",
  },
  {
    src: "/images/blog/popping-rumbling/03-electric.jpg",
    alt: "Electric water heater components",
  },
  {
    src: "/images/blog/popping-rumbling/04-gas.jpg",
    alt: "Gas water heater service area",
  },
  {
    src: "/images/blog/popping-rumbling/05-pressure.jpg",
    alt: "Water pressure diagnosis for a home plumbing system",
  },
  {
    src: "/images/blog/popping-rumbling/07-inspect.jpg",
    alt: "Plumbing inspection of a residential water heater",
  },
  {
    src: "/images/blog/popping-rumbling/09-emergency.jpg",
    alt: "Emergency plumbing response for water heater issues",
  },
];

const MAINTENANCE_INLINE: readonly BlogInlineImage[] = [
  {
    src: "/images/blog/popping-rumbling/01-flush.jpg",
    alt: "Routine water heater maintenance flush",
  },
  {
    src: "/images/blog/popping-rumbling/07-inspect.jpg",
    alt: "Home plumbing inspection",
  },
  {
    src: "/images/blog/popping-rumbling/06-shutoff.jpg",
    alt: "Main water shutoff during plumbing service",
  },
];

const TIPS_INLINE: readonly BlogInlineImage[] = [
  {
    src: "/images/blog/popping-rumbling/08-leak.jpg",
    alt: "Plumbing leak inspection",
  },
  {
    src: "/images/blog/popping-rumbling/05-pressure.jpg",
    alt: "Home water pressure check",
  },
  {
    src: "/images/blog/popping-rumbling/07-inspect.jpg",
    alt: "Residential plumbing inspection",
  },
];

export function getDefaultInlineImages(
  category: string,
): readonly BlogInlineImage[] {
  switch (category) {
    case "Water Heaters":
      return WATER_HEATER_INLINE;
    case "Maintenance":
      return MAINTENANCE_INLINE;
    case "Tips":
    case "Drains":
      return TIPS_INLINE;
    default:
      return WATER_HEATER_INLINE;
  }
}
