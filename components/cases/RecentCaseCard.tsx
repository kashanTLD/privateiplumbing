import Link from "next/link";
import type { RecentCase } from "@/lib/types";
import { getRecentCaseHref } from "@/content/cases";
import { site } from "@/content/site";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-ink";

export function RecentCaseCard({ item }: { item: RecentCase }) {
  const href = getRecentCaseHref(item);

  return (
    <article
      data-recent-case
      className="flex h-full flex-col bg-white px-6 py-7 shadow-[0_10px_28px_rgb(0_0_0/0.12)] transition-[transform,box-shadow] duration-500 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgb(0_0_0/0.16)] sm:px-7 sm:py-8"
    >
      <h3 className="font-sans text-xl leading-snug font-bold tracking-[-0.01em] text-dossier-ink sm:text-[1.35rem]">
        <Link href={href} className={`transition-colors hover:text-gold-ink ${focus}`}>
          {item.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm text-dossier-ink/55">
        By {item.author} · {item.date}
      </p>
      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-dossier-ink/85">
        {item.summary}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dossier-ink/10 pt-5">
        <a
          href={site.phoneHref}
          className={`text-sm font-medium text-gold-ink transition-colors hover:text-dossier-ink ${focus}`}
        >
          {site.phoneDisplay}
        </a>
        <a
          href={site.emailHref}
          className={`text-sm font-medium text-gold-ink transition-colors hover:text-dossier-ink ${focus}`}
        >
          {site.email}
        </a>
        <Link
          href={href}
          className={`ml-auto text-sm font-semibold tracking-wide text-dossier-ink underline-offset-4 transition-colors hover:text-gold-ink hover:underline ${focus}`}
        >
          Read more
        </Link>
      </div>
    </article>
  );
}
