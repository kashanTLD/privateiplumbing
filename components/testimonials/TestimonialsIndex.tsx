"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { WitnessCard } from "@/components/testimonials/WitnessCard";
import { useWitnessMotion } from "@/components/testimonials/useWitnessMotion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  chunkRows,
  longTestimonials,
  mediumTestimonials,
  shortTestimonials,
  testimonials,
} from "@/content/testimonials";
import { site } from "@/content/site";
import type { Testimonial } from "@/lib/types";

const sections = [
  {
    id: "long-reviews",
    label: "Long reviews",
    items: longTestimonials,
    variant: "feature" as const,
  },
  {
    id: "medium-reviews",
    label: "Medium reviews",
    items: mediumTestimonials,
    variant: "medium" as const,
  },
  {
    id: "short-reviews",
    label: "Short reviews",
    items: shortTestimonials,
    variant: "compact" as const,
  },
];

function ReviewRows({
  items,
  variant,
}: {
  items: Testimonial[];
  variant: "feature" | "medium" | "compact";
}) {
  const rows = chunkRows(items, 3);

  return (
    <div className="space-y-5 sm:space-y-6">
      {rows.map((row) => (
        <ul
          key={row.map((item) => item.id).join("-")}
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          {row.map((item) => (
            <li key={item.id} className="min-w-0">
              <WitnessCard item={item} variant={variant} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function TestimonialsIndex() {
  const root = useRef<HTMLElement>(null);
  const count = String(testimonials.statements.length).padStart(2, "0");

  useWitnessMotion(root);

  return (
    <article ref={root} className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[{ href: "/", label: "Home" }, { label: "Testimonials" }]}
        />

        <div className="mt-10 sm:mt-14">
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
            lede={`${testimonials.lede} ${testimonials.fileNote}`}
          />
        </div>

        <p className="mt-8 font-mono text-[0.68rem] tracking-[0.2em] text-muted uppercase">
          File · {count} statements
        </p>

        <div className="mt-14 space-y-8 sm:mt-16 sm:space-y-10">
          {sections.map((section) => (
            <section key={section.id} aria-label={section.label}>
              <ReviewRows items={section.items} variant={section.variant} />
            </section>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-gold/20 pt-10 sm:mt-20 sm:flex-row sm:items-end">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Ready to open a file of your own? Tell us what you are seeing.
          </p>
          <Button href="/#contact">{site.requestLabel}</Button>
        </div>
      </Container>
    </article>
  );
}
