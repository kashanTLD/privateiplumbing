import Link from "next/link";
import type { ReactNode } from "react";
import type { Service } from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const linkClassName = `font-semibold text-gold underline-offset-4 transition-colors hover:text-gold-highlight hover:underline ${focus}`;

const BRAND_NAME = "Private I Plumbing";

function linkFirstOccurrence(
  text: string,
  label: string,
  href: string,
  caseInsensitive = false,
): { text: string; linked: boolean } {
  if (text.includes(`[${label}](`)) {
    return { text, linked: true };
  }

  if (caseInsensitive) {
    const index = text.toLowerCase().indexOf(label.toLowerCase());
    if (index === -1) return { text, linked: false };
    const actual = text.slice(index, index + label.length);
    if (text.includes(`[${actual}](`)) {
      return { text, linked: true };
    }
    return {
      text:
        text.slice(0, index) +
        `[${actual}](${href})` +
        text.slice(index + label.length),
      linked: true,
    };
  }

  const index = text.indexOf(label);
  if (index === -1) return { text, linked: false };
  return {
    text:
      text.slice(0, index) +
      `[${label}](${href})` +
      text.slice(index + label.length),
    linked: true,
  };
}

/** Parse markdown `[label](href)` into React nodes. */
export function renderMarkdownLinks(text: string): ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);

  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!match) return <span key={index}>{part}</span>;

    const [, label, href] = match;
    return (
      <Link key={index} href={href} className={linkClassName}>
        {label}
      </Link>
    );
  });
}

/**
 * Page-scoped interlinker: at most one brand → `/` and one service name →
 * main service page across the whole page.
 */
export function createServiceAreaInterlinkRenderer(service: Service) {
  let brandLinked = false;
  let serviceLinked = false;
  const serviceHref = getServiceHref(service);

  function inject(text: string): string {
    let next = text;

    if (!brandLinked) {
      const result = linkFirstOccurrence(next, BRAND_NAME, "/");
      next = result.text;
      if (result.linked) brandLinked = true;
    }

    if (!serviceLinked) {
      const result = linkFirstOccurrence(next, service.name, serviceHref, true);
      next = result.text;
      if (result.linked) serviceLinked = true;
    }

    return next;
  }

  function render(text: string): ReactNode {
    return renderMarkdownLinks(inject(text));
  }

  return { inject, render };
}

export type ServiceAreaInterlinkRenderer = ReturnType<
  typeof createServiceAreaInterlinkRenderer
>;
