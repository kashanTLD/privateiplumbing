"use client";

import { useState } from "react";
import { renderMarkdownLinks } from "@/components/services/serviceAreaRichText";
import type { FaqItem } from "@/lib/types";

/** Drop leading "1. " / "2." style prefixes; Q.01 labels already show the number. */
function faqHeading(question: string) {
  return question.replace(/^\d+\.\s*/, "").trimStart();
}

export function ServiceAreaFaqList({
  items,
}: {
  items: readonly FaqItem[];
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <ul className="mx-auto mt-10 max-w-3xl sm:mt-12">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <li key={item.id} className="relative border-b border-gold/15">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`service-area-faq-${item.id}`}
              id={`service-area-faq-trigger-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-start justify-between gap-4 py-5 pl-1 text-left transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:py-6"
            >
              <span className="flex gap-4 sm:gap-6">
                <span className="mt-1 shrink-0 font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                  Q.{item.id}
                </span>
                <span className="font-display text-2xl leading-[1.05] font-extrabold tracking-wide text-paper uppercase sm:text-3xl">
                  {faqHeading(item.question)}
                </span>
              </span>
              <span
                aria-hidden
                className="mt-1 inline-flex size-6 shrink-0 items-center justify-center text-gold transition-transform"
                style={{ transform: isOpen ? "rotate(45deg)" : undefined }}
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="none">
                  <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </button>
            {isOpen ? (
              <div
                id={`service-area-faq-${item.id}`}
                role="region"
                aria-labelledby={`service-area-faq-trigger-${item.id}`}
                className="max-w-2xl pb-6 pl-10 sm:pl-14"
              >
                <p className="leading-relaxed text-muted">
                  {renderMarkdownLinks(item.answer)}
                </p>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
