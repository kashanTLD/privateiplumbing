import { hero } from "@/content/hero";

export function HeroEvidence() {
  return (
    <ol className="pointer-events-none absolute top-1/2 right-8 z-10 hidden -translate-y-1/2 flex-col gap-5 lg:flex lg:right-12">
      {hero.evidence.map((item, index) => (
        <li
          key={item}
          data-hero-evidence
          data-hero-reveal
          className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase"
        >
          {String(index + 1).padStart(2, "0")} {item}
        </li>
      ))}
    </ol>
  );
}
