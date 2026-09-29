import { hero } from "@/content/hero";

const display =
  "font-display text-[clamp(3.25rem,13.5vw,10.5rem)] leading-[0.8] font-extrabold tracking-[-0.035em] uppercase [font-kerning:none]";

export function HeroTitle() {
  return (
    <div data-hero-stage className="relative">
      <div
        data-hero-echo
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${display} text-transparent opacity-0 will-change-transform [-webkit-text-stroke:1px_#c6a15b]`}
      >
        {hero.lines.map((line) => (
          <span key={line} data-hero-echo-line className="block whitespace-nowrap">
            {line}
          </span>
        ))}
      </div>
      <h1
        data-hero-title
        className={`relative max-w-full ${display} text-paper will-change-transform [text-rendering:optimizeSpeed]`}
      >
        {hero.lines.map((line) => (
          <span key={line} className="block">
            <span data-hero-mask className="block">
              <span data-hero-line data-hero-reveal className="block whitespace-nowrap">
                {line}
              </span>
            </span>
          </span>
        ))}
      </h1>
      <span
        data-hero-rule
        aria-hidden
        className="mt-5 block h-px w-full max-w-xs origin-left bg-gold sm:max-w-sm"
      />
    </div>
  );
}
