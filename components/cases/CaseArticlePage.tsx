import Link from "next/link";
import { CaseContactBanner } from "@/components/cases/CaseContactBanner";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { GoldRule } from "@/components/graphics/GoldRule";
import {
  getNewerRecentCase,
  getOlderRecentCase,
  getRecentCaseHref,
} from "@/content/cases";
import type { RecentCase } from "@/lib/types";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) {
      return (
        <strong key={`${keyPrefix}-b-${index}`} className="font-semibold text-paper">
          {bold[1]}
        </strong>
      );
    }
    return <span key={`${keyPrefix}-t-${index}`}>{part}</span>;
  });
}

function renderRichText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return <span key={index}>{renderInline(part, String(index))}</span>;

    const [, label, href] = match;
    return (
      <Link
        key={index}
        href={href}
        className={`font-semibold text-gold underline-offset-4 transition-colors hover:text-gold-highlight hover:underline ${focus}`}
      >
        {label}
      </Link>
    );
  });
}

export function CaseArticlePage({ item }: { item: RecentCase }) {
  const older = getOlderRecentCase(item.slug);
  const newer = getNewerRecentCase(item.slug);

  return (
    <article className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[
            { href: "/", label: "Home" },
            { href: "/recent-cases", label: "Recent Cases" },
            { label: item.title },
          ]}
        />

        <header className="mt-10 max-w-3xl sm:mt-14">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            Solution file
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl lg:text-6xl">
            {item.title}
          </h1>
          <p className="mt-5 font-mono text-[0.68rem] tracking-[0.14em] text-muted uppercase">
            By {item.author} · {item.date}
          </p>
          {item.lede ? (
            <p className="mt-8 text-lg leading-relaxed text-muted">{item.lede}</p>
          ) : null}
          <GoldRule className="mt-10 max-w-xs" />
        </header>

        <div className="mt-12 max-w-3xl space-y-12 sm:mt-14">
          {item.sections?.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-3xl leading-[0.95] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl">
                {section.heading}
              </h2>
              <div className="mt-5 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="text-base leading-relaxed text-muted">
                    {renderRichText(paragraph)}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {item.closing ? (
            <p className="border-l border-gold/40 pl-5 text-base leading-relaxed text-paper">
              {renderRichText(item.closing)}
            </p>
          ) : null}
        </div>

      </Container>

      <div className="mt-14 sm:mt-16">
        <CaseContactBanner />
      </div>

      <Container>
        <div className="mt-16 flex flex-col gap-4 border-t border-gold/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/recent-cases"
            className={`font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase transition-colors hover:text-gold-highlight ${focus}`}
          >
            All recent cases
          </Link>
          {older ? (
            <Link
              href={getRecentCaseHref(older)}
              className={`max-w-md text-right font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase transition-colors hover:text-paper ${focus}`}
            >
              <span className="block text-gold">Older post</span>
              <span className="mt-1 block normal-case tracking-normal text-muted">
                {older.title}
              </span>
            </Link>
          ) : newer ? (
            <Link
              href={getRecentCaseHref(newer)}
              className={`max-w-md text-right font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase transition-colors hover:text-paper ${focus}`}
            >
              <span className="block text-gold">Newer post</span>
              <span className="mt-1 block normal-case tracking-normal text-muted">
                {newer.title}
              </span>
            </Link>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
