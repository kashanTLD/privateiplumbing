"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { details } from "@/content/details";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Details() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-details-panel]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-details-field]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-details-stamp]", { autoAlpha: 1, scale: 1, rotate: 0 });
            return;
          }

          gsap.fromTo(
            "[data-details-panel]",
            { autoAlpha: 0, y: 48 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.95,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-details-panel]", start: "top 82%" },
            },
          );

          gsap.fromTo(
            "[data-details-field]",
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: { trigger: "[data-details-panel]", start: "top 72%" },
            },
          );

          gsap.fromTo(
            "[data-details-stamp]",
            { autoAlpha: 0, scale: 1.25, rotate: -10 },
            {
              autoAlpha: 1,
              scale: 1,
              rotate: 0,
              duration: 0.6,
              ease: "back.out(2.2)",
              scrollTrigger: { trigger: "[data-details-panel]", start: "top 58%" },
            },
          );
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  const label =
    "font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase";

  return (
    <section
      ref={root}
      id="details"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow={details.eyebrow}
          title={details.title}
          lede={details.lede}
        />

        <article
          data-details-panel
          className="relative mt-16 bg-panel px-6 py-10 text-paper will-change-transform sm:mt-20 sm:px-12 sm:py-14"
        >
          <DossierCorners className="inset-3 text-gold" />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <p data-details-field className={label}>
              {details.header}
            </p>
            <span
              data-details-stamp
              className="inline-block -rotate-6 border border-gold-muted px-3 py-1.5 font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase"
            >
              {details.stamp}
            </span>
          </div>

          <GoldRule className="my-8 max-w-xs" />

          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {details.fields.map((field) => (
              <div key={field.label} data-details-field>
                <dt className={label}>{field.label}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{field.text}</dd>
              </div>
            ))}
          </dl>

          <GoldRule className="mt-10 max-w-full" />
          <p data-details-field className="mt-6 text-sm leading-relaxed text-muted">
            {details.note}
          </p>
        </article>
      </Container>
    </section>
  );
}
