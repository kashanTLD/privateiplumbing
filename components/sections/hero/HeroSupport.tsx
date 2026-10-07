import { Slogan } from "@/components/brand/Slogan";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/hero";
import { site } from "@/content/site";

export function HeroSupport() {
  return (
    <div data-hero-support className="mt-5 flex max-w-xl flex-col gap-4 sm:mt-6 sm:gap-6">
      <div data-hero-slogan data-hero-reveal>
        <Slogan className="text-2xl sm:text-3xl lg:text-4xl" />
      </div>
      <div data-hero-lede data-hero-reveal>
        <p className="max-w-xl text-base leading-relaxed text-paper/85 sm:text-lg">{hero.lede}</p>
        <p className="mt-3 font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase">
          {site.serviceArea}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <span data-hero-action data-hero-reveal className="inline-flex">
          <Button href="/#contact">{site.requestLabel}</Button>
        </span>
        <span data-hero-action data-hero-reveal className="inline-flex">
          <Button href="/#method" variant="outline">
            {hero.methodLabel}
          </Button>
        </span>
      </div>
    </div>
  );
}
