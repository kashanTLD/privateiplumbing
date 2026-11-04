"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import { Container } from "@/components/layout/Container";
import { JurisdictionMap } from "@/components/sections/JurisdictionMap";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areas } from "@/content/areas";
import { site } from "@/content/site";
import { getAreaHref } from "@/lib/serviceRoutes";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ServiceAreas() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-areas-tag]", { autoAlpha: 1, y: 0, scale: 1 });
            gsap.set("[data-areas-map]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-areas-cta]", { autoAlpha: 1, y: 0 });
            return;
          }

          // Avoid transform scrub on the map wrapper — Leaflet tiles break under CSS transforms.
          gsap.fromTo(
            "[data-areas-map]",
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-areas-map]", start: "top 85%" },
            },
          );

          gsap.fromTo(
            "[data-areas-tag]",
            { autoAlpha: 0, y: 16, scale: 0.96 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power3.out",
              stagger: { each: 0.06, from: "center" },
              scrollTrigger: { trigger: "[data-areas-grid]", start: "top 82%" },
            },
          );

          gsap.fromTo(
            "[data-areas-cta]",
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-areas-cta]", start: "top 90%" },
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
      id="areas"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading eyebrow={areas.eyebrow} title={areas.title} lede={areas.lede} />

        <div className="mt-16 grid items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <JurisdictionMap />
          </div>

          <div>
            <ul
              data-areas-grid
              className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4"
            >
              {areas.list.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={getAreaHref(area)}
                    data-areas-tag
                    className="flex min-h-12 items-center gap-2 bg-panel px-3 py-3 font-mono text-[0.68rem] leading-snug tracking-[0.12em] text-paper uppercase transition-colors hover:bg-gold/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[0.72rem] sm:tracking-[0.16em]"
                  >
                    <EvidenceMarker className="size-3.5 shrink-0 text-gold" />
                    <span>
                      {area.name}
                      <span className="text-muted"> WA</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p data-areas-cta className="mt-8 text-sm leading-relaxed text-muted">
              {areas.note}
            </p>
            <div data-areas-cta className="mt-6">
              <Button href="/#contact">{site.requestLabel}</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
