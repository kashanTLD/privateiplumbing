"use client";

import { useRef } from "react";
import { ServiceCard } from "@/components/brand/ServiceCard";
import { Container } from "@/components/layout/Container";
import { useServicesRail } from "@/components/sections/useServicesRail";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { closingService, services } from "@/content/services";
import { site } from "@/content/site";

const total = String(services.length).padStart(2, "0");

export function Services() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useServicesRail({
    root,
    viewport,
    track,
    counter,
    count: services.length,
  });

  return (
    <section ref={root} id="services" className="relative scroll-mt-28 pt-24 sm:pt-32">
      <Container>
        <SectionHeading
          eyebrow="Residential plumbing"
          title="What we investigate and repair"
          lede="Every call starts with a problem. Our work is to follow the clues, identify the cause, and complete the repair."
        />
      </Container>

      <div
        ref={viewport}
        className="relative mt-14 h-[78svh] snap-x snap-mandatory overflow-x-auto overflow-y-hidden sm:mt-20 lg:h-screen lg:snap-none lg:overflow-hidden"
      >
        <span
          data-rail-ghost
          aria-hidden
          className="pointer-events-none absolute top-[32%] left-0 font-display text-[18vw] leading-none font-extrabold whitespace-nowrap text-paper/5 uppercase"
        >
          Every leak tells a story
        </span>

        <div
          ref={track}
          className="relative flex h-full items-center gap-6 pr-[max(1.25rem,calc((100%-78vw)/2))] pb-16 pl-5 will-change-transform sm:gap-8 sm:pr-[max(2rem,calc((100%-52vw)/2))] sm:pl-8 lg:gap-8 lg:pr-[max(3rem,calc((100%-28vw)/2))] lg:pl-12 lg:perspective-distant lg:transform-3d"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.name}
              service={service}
              index={index}
              priority={index < 2}
            />
          ))}
           <ServiceCard
              key={closingService.name}
              service={closingService}
              index={services.length}
              priority={services.length < 2}
            />
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center gap-6 bg-linear-to-t from-ink via-ink/80 to-transparent px-5 py-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            <span className="lg:hidden">Swipe</span>
            <span ref={counter} className="hidden lg:inline">
              01
            </span>
            <span className="hidden text-muted lg:inline"> / {total}</span>
          </span>
          <span className="ml-auto font-mono text-[0.68rem] tracking-[0.2em] text-muted uppercase">
            Scroll
          </span>
        </div>
      </div>

      <Container className="py-14 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              Not listed
            </p>
            <h3 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
              {closingService.name}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{closingService.summary}</p>
          </div>
          <Button href="/#contact">{site.requestLabel}</Button>
        </div>
      </Container>
    </section>
  );
}
