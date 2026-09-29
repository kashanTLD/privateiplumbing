"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areas } from "@/content/areas";
import { site } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function JurisdictionMap() {
  return (
    <svg
      data-areas-map
      viewBox="0 0 280 360"
      className="mx-auto h-auto w-full max-w-xs text-gold will-change-transform sm:max-w-sm"
      fill="none"
      aria-hidden
    >
      <path
        data-areas-path
        d="M140 28 C98 42 72 78 68 120 C62 168 78 210 96 248 C110 278 118 300 112 332 L140 348 L168 332 C162 300 170 278 184 248 C202 210 218 168 212 120 C208 78 182 42 140 28 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="opacity-90"
      />
      <path
        data-areas-path
        d="M140 72 C118 82 104 104 102 128 C98 158 110 186 122 210 C130 228 134 242 132 260"
        stroke="currentColor"
        strokeWidth="1"
        className="opacity-40"
      />
      <circle cx="140" cy="148" r="4" fill="currentColor" className="opacity-80" />
      <circle cx="168" cy="132" r="3" fill="currentColor" className="opacity-50" />
      <circle cx="118" cy="176" r="3" fill="currentColor" className="opacity-50" />
      <circle cx="156" cy="198" r="2.5" fill="currentColor" className="opacity-40" />
    </svg>
  );
}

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

          const paths = root.current?.querySelectorAll<SVGPathElement>("[data-areas-path]");
          if (paths?.length) {
            paths.forEach((path) => {
              const length = path.getTotalLength();
              gsap.set(path, {
                strokeDasharray: length,
                strokeDashoffset: length,
              });
            });
            gsap.to(paths, {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: "power2.out",
              stagger: 0.15,
              scrollTrigger: { trigger: "[data-areas-map]", start: "top 80%" },
            });
          }

          gsap.fromTo(
            "[data-areas-map]",
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-areas-map]", start: "top 85%" },
            },
          );

          gsap.to("[data-areas-map-scrub]", {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });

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
          <div data-areas-map-scrub className="will-change-transform">
            <JurisdictionMap />
          </div>

          <div>
            <ul
              data-areas-grid
              className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4"
            >
              {areas.list.map((area) => (
                <li
                  key={area.name}
                  data-areas-tag
                  className="flex items-center gap-2 bg-panel px-3 py-3 font-mono text-[0.72rem] tracking-[0.16em] text-paper uppercase"
                >
                  <EvidenceMarker className="size-3.5 shrink-0 text-gold" />
                  {area.name}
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
