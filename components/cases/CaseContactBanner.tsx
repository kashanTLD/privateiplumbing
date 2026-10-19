import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { site } from "@/content/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper";

export function CaseContactBanner() {
  return (
    <aside className="bg-gold">
      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p className="max-w-md font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-ink uppercase sm:text-5xl lg:text-[3.25rem]">
            Talk to us today!
          </p>

          <Link
            href="/contact"
            className={`inline-flex min-h-14 items-center gap-2.5 bg-white px-7 py-4 text-base font-semibold text-dossier-ink shadow-[0_8px_20px_rgb(0_0_0/0.12)] transition-[background-color,transform] duration-300 hover:bg-paper hover:-translate-y-0.5 ${focus}`}
          >
            Get a Free Estimate
            <span aria-hidden className="text-xl leading-none">
              ›
            </span>
          </Link>

          <a
            href={site.phoneHref}
            className={`group flex items-center gap-4 transition-opacity hover:opacity-90 ${focus}`}
          >
            <span
              aria-hidden
              className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-gold-ink shadow-[0_6px_16px_rgb(0_0_0/0.1)] sm:size-16"
            >
              <svg viewBox="0 0 24 24" className="size-6 fill-current sm:size-7" aria-hidden>
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8Z" />
              </svg>
            </span>
            <span className="leading-tight">
              <span className="block text-base font-medium text-ink/85">Call Now!</span>
              <span className="mt-1 block font-display text-3xl leading-none font-extrabold tracking-wide text-ink sm:text-4xl">
                {site.phoneDisplay}
              </span>
            </span>
          </a>
        </div>
      </Container>
    </aside>
  );
}
