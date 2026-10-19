"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CaseCard } from "@/components/brand/CaseCard";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { casesSection, featuredCase } from "@/content/cases";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Cases() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-case-field]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-case-evidence]", { autoAlpha: 1, x: 0 });
            gsap.set("[data-case-stamp]", { autoAlpha: 1, scale: 1, rotate: 0 });
            gsap.set("[data-case-card]", { autoAlpha: 1, y: 0 });
            return;
          }

          const card = root.current?.querySelector<HTMLElement>("[data-case-card]");

          gsap.fromTo(
            "[data-case-card]",
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: { trigger: root.current, start: "top 78%" },
            },
          );

          gsap.fromTo(
            "[data-case-field]",
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: card, start: "top 72%" },
            },
          );

          gsap.fromTo(
            "[data-case-evidence]",
            { autoAlpha: 0, x: 10 },
            {
              autoAlpha: 1,
              x: 0,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.06,
              scrollTrigger: { trigger: card, start: "top 68%" },
            },
          );

          gsap.fromTo(
            "[data-case-stamp]",
            { autoAlpha: 0, scale: 1.25, rotate: -14 },
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              duration: 0.65,
              delay: 0.2,
              ease: "back.out(2.2)",
              scrollTrigger: { trigger: card, start: "top 60%" },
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
      id="cases"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow={casesSection.eyebrow}
          title={casesSection.title}
          lede={casesSection.lede}
        />
        <div className="mt-16 sm:mt-20">
          <CaseCard file={featuredCase} />
        </div>
        <div className="mt-10 flex justify-start sm:mt-12">
          <Button href="/recent-cases" variant="outline">
            All recent cases
          </Button>
        </div>
      </Container>
    </section>
  );
}
