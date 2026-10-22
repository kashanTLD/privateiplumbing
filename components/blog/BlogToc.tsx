"use client";

import { useEffect, useState } from "react";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function BlogToc({
  items,
}: {
  items: readonly { id: string; label: string }[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <>
      <nav
        aria-label="On this page"
        className="hidden lg:block lg:sticky lg:top-28"
      >
        <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
          On this page
        </p>
        <ul className="mt-5 space-y-3 border-l border-gold/25 pl-4">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block font-mono text-[0.65rem] leading-snug tracking-[0.12em] uppercase transition-colors ${focus} ${
                    active
                      ? "text-gold"
                      : "text-muted hover:text-paper"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav
        aria-label="On this page"
        className="mb-10 -mx-1 overflow-x-auto pb-2 lg:hidden"
      >
        <ul className="flex w-max gap-2 px-1">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`inline-block whitespace-nowrap border px-3 py-2 font-mono text-[0.62rem] tracking-[0.14em] uppercase transition-colors ${focus} ${
                    active
                      ? "border-gold bg-gold/15 text-gold"
                      : "border-gold/30 text-muted hover:border-gold/60 hover:text-paper"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
