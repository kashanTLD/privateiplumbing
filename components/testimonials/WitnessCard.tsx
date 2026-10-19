import { GoldRule } from "@/components/graphics/GoldRule";
import type { Testimonial } from "@/lib/types";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const variants = {
  feature: {
    article: "px-5 py-8 sm:px-6 sm:py-9 lg:px-7 lg:py-10",
    star: "h-3.5 w-3.5",
    quoteWrap: "relative mt-5 flex-1",
    link: "mt-4",
    quote: "font-serif text-base leading-relaxed text-paper italic sm:text-lg",
    name: "text-sm text-paper sm:text-base",
    rule: "my-6",
  },
  medium: {
    article: "px-5 py-7 sm:px-6 sm:py-8",
    star: "h-3.5 w-3.5",
    quoteWrap: "relative mt-4 flex-1",
    link: "mt-4",
    quote: "font-serif text-sm leading-relaxed text-paper italic sm:text-base",
    name: "text-sm text-paper",
    rule: "my-5",
  },
  compact: {
    article: "px-5 py-6",
    star: "h-3 w-3",
    quoteWrap: "relative mt-3 flex-1",
    link: "mt-3",
    quote: "font-serif text-sm leading-relaxed text-paper italic",
    name: "text-sm text-paper",
    rule: "my-4",
  },
  preview: {
    article: "px-5 py-8 sm:px-6 sm:py-10",
    star: "h-3.5 w-3.5",
    quoteWrap: "relative mt-5 flex-1",
    link: "mt-4",
    quote: "font-serif text-base leading-relaxed text-paper italic sm:text-lg",
    name: "text-sm text-paper",
    rule: "my-6",
  },
} as const;

export function WitnessCard({
  item,
  variant = "preview",
  className = "",
  quoteClassName,
}: {
  item: Testimonial;
  variant?: keyof typeof variants;
  className?: string;
  quoteClassName?: string;
}) {
  const style = variants[variant];
  const meta = [
    item.localGuide ? "Local Guide" : null,
    item.city,
    item.service,
    item.note,
  ].filter(Boolean);

  return (
    <article
      data-witness
      className={`flex h-full flex-col bg-panel transition-colors duration-500 hover:bg-gold/5 ${style.article} ${className}`}
    >
      <p
        data-witness-stamp
        className="flex items-center gap-1 text-gold will-change-transform"
      >
        <span className="sr-only">5 out of 5</span>
        {Array.from({ length: 5 }, (_, index) => (
          <svg key={index} aria-hidden viewBox="0 0 20 20" className={`${style.star} fill-current`}>
            <path d="M10 1.5 12.4 7l6.1.5-4.6 4 1.4 5.9L10 14.8 4.7 17.4 6.1 11.5 1.5 7.5 7.6 7 10 1.5Z" />
          </svg>
        ))}
      </p>

      <div className={style.quoteWrap}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center gap-2"
        >
          <span data-witness-redact className="block h-3 origin-left bg-ink" />
          <span data-witness-redact className="block h-3 w-[90%] origin-left bg-ink/90" />
          <span data-witness-redact className="block h-3 w-[70%] origin-left bg-gold/40" />
        </div>
        <blockquote className={quoteClassName ?? style.quote}>“{item.quote}”</blockquote>
      </div>

      <GoldRule className={`${style.rule} max-w-18`} />
      <p className={style.name}>{item.name}</p>
      {meta.length > 0 ? (
        <p className="mt-1 font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
          {meta.join(" · ")}
        </p>
      ) : null}
      {item.href ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${style.link} inline-flex font-mono text-[0.65rem] tracking-[0.16em] text-gold uppercase transition-colors duration-300 hover:text-gold-highlight ${focus}`}
        >
          Google review
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
    </article>
  );
}
