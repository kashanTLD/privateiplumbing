import { HeaderLogo } from "@/components/brand/HeaderLogo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { hero } from "@/content/hero";

/** “RESIDENTIAL PLUMBING” — 20 glyphs, same tracking as the eyebrow. */
const labelWidth = "w-[calc(20ch+4.18em)]";
const labelType = "font-mono text-[0.68rem] tracking-[0.22em] uppercase";

/** Logo spans the eyebrow label; file meta stays on the row beneath it. */
export function HeroFileMeta({ showLogo = false }: { showLogo?: boolean }) {
  return (
    <div
      data-hero-meta
      data-hero-reveal
      className="absolute inset-x-0 top-6 z-10 px-5 sm:px-8 lg:px-12"
    >
      {showLogo ? (
        <div className={`mb-3 ${labelWidth} ${labelType}`}>
          <HeaderLogo variant="hero" className="block w-full" />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5">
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
    </div>
  );
}
