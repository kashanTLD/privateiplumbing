"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CaseCard } from "@/components/brand/CaseCard";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredCase } from "@/content/cases";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FeaturedCase() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const card = root.current?.querySelector<HTMLElement>("[data-case-card]");
          if (!card) return;

          if (context.conditions?.reduceMotion) {
            gsap.set([card, "[data-case-note]"], { autoAlpha: 1, y: 0 });
            return;
          }

          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 86%" } })
            .fromTo(
              card,
              { autoAlpha: 0, y: 90, rotationX: 14, transformOrigin: "50% 100%" },
              { autoAlpha: 1, y: 0, rotationX: 0, duration: 1.1, ease: "power3.out" },
              0,
            )
            .fromTo(
              card.querySelectorAll("[data-case-field]"),
              { autoAlpha: 0, y: 24 },
              { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.09 },
              0.35,
            )
            .fromTo(
              card.querySelector("[data-case-stamp]"),
              { autoAlpha: 0, scale: 1.6, rotate: 16 },
              { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.8)" },
              0.7,
            )
            .fromTo(
              "[data-case-note]",
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
              0.8,
            );

          gsap.to(card, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="cases"
      className="relative scroll-mt-28 overflow-hidden border-t border-hairline py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="Case file"
          title="The record of a job"
          lede="A call becomes a file: what was found, what it meant, and how it was solved."
        />
        <div className="mt-20 perspective-distant transform-3d sm:mt-24">
          <CaseCard file={featuredCase} />
        </div>
        {featuredCase.placeholder ? (
          <p
            data-case-note
            className="mt-5 font-mono text-[0.65rem] tracking-[0.14em] text-muted uppercase"
          >
            Sample file. Published cases will come from completed jobs.
          </p>
        ) : null}
      </Container>
    </section>
  );
}
