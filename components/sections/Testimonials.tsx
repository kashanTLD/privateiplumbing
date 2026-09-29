"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-witness]", { autoAlpha: 1, y: 0, scale: 1 });
            return;
          }

          gsap.fromTo(
            "[data-witness]",
            { autoAlpha: 0, y: 28, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: { trigger: "[data-witness-rail]", start: "top 80%" },
            },
          );
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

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
          {testimonials.statements.map((item) => (
            <article
              key={item.id}
              data-witness
              className="w-[min(85vw,22rem)] shrink-0 snap-center bg-panel px-5 py-8 sm:w-auto sm:px-6 sm:py-10"
            >
              <p className="font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                Witness · {item.id}
                {item.placeholder ? " · Sample" : null}
              </p>
              <blockquote className="mt-5 font-serif text-xl leading-snug text-paper italic sm:text-2xl">
                “{item.quote}”
              </blockquote>
              <GoldRule className="my-6 max-w-[4.5rem]" />
              <p className="text-sm text-paper">{item.name}</p>
              <p className="mt-1 font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase">
                {item.city} · {item.service}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
