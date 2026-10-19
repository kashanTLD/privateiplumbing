"use client";

import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { WitnessCard } from "@/components/testimonials/WitnessCard";
import { useWitnessMotion } from "@/components/testimonials/useWitnessMotion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredTestimonials, testimonials } from "@/content/testimonials";

export function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useWitnessMotion(root);

  return (
    <section
      ref={root}
      id="testimonials"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          lede={testimonials.lede}
        />

        <div
          data-witness-rail
          className="-mx-5 mt-16 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-20 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {featuredTestimonials.map((item) => (
            <WitnessCard
              key={item.id}
              item={item}
              quoteClassName="font-serif text-lg leading-snug text-paper italic sm:text-xl"
              className="w-[min(85vw,22rem)] shrink-0 snap-center sm:w-auto"
            />
          ))}
        </div>

        <div className="mt-10 flex justify-start sm:mt-12">
          <Button href="/testimonials" variant="outline">
            All testimonials
          </Button>
        </div>
      </Container>
    </section>
  );
}
