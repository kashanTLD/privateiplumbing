import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/content/hero";

export function HeroFileMeta() {
  return (
    <div
      data-hero-meta
      data-hero-reveal
      className="absolute inset-x-0 top-20 z-10 flex flex-wrap items-center gap-x-4 gap-y-1 px-5 sm:top-24 sm:gap-x-5 sm:px-8 lg:px-12"
    >
      <Eyebrow>{hero.eyebrow}</Eyebrow>
      <p
        data-hero-file
        className="font-mono text-[0.68rem] tracking-[0.2em] text-muted uppercase"
      >
        {hero.fileLabel}
      </p>
      <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
        Status{" "}
        <span data-hero-status className="inline-block will-change-[opacity]">
          {hero.status}
        </span>
      </p>
    </div>
  );
}
