"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { why } from "@/content/why";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const paper = "#f4efe6";
const gold = "#c6a15b";

export function WhyChooseUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const track = root.current?.querySelector<HTMLElement>("[data-why-track]");

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-why-row]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-why-progress]", { scaleY: 1 });
            gsap.set("[data-why-ghost]", { autoAlpha: 0.08 });
            gsap.set("[data-why-marker] path, [data-why-marker] circle", {
              strokeDashoffset: 0,
            });
            return;
          }

          if (track) {
            gsap.fromTo(
              "[data-why-progress]",
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                transformOrigin: "top center",
                scrollTrigger: {
                  trigger: track,
                  start: "top 70%",
                  end: "bottom 65%",
                  scrub: 0.6,
                },
              },
            );
          }

          gsap.fromTo(
            "[data-why-ghost]",
            { yPercent: 12 },
            {
              yPercent: -18,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );

          gsap.utils.toArray<HTMLElement>("[data-why-row]", root.current).forEach((row) => {
            const marker = row.querySelector<SVGElement>("[data-why-marker]");
            const step = row.querySelector<HTMLElement>("[data-why-step]");
            const strokes = marker
              ? gsap.utils.toArray<SVGGeometryElement>("path, circle[stroke]", marker)
              : [];

            strokes.forEach((el) => {
              const length = el.getTotalLength();
              gsap.set(el, { strokeDasharray: length, strokeDashoffset: length });
            });

            gsap.set(row, { borderLeftColor: "transparent" });

            const tl = gsap.timeline({
              scrollTrigger: { trigger: row, start: "top 82%" },
            });

            tl.fromTo(
              row,
              { autoAlpha: 0, y: 28 },
              { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out" },
              0,
            );

            if (strokes.length) {
              tl.to(
                strokes,
                { strokeDashoffset: 0, duration: 0.45, ease: "power2.out", stagger: 0.04 },
                0.15,
              );
            }

            tl.fromTo(
              row,
              { borderLeftColor: gold },
              { borderLeftColor: "transparent", duration: 0.5, ease: "power2.out" },
              0.2,
            );

            if (step) {
              tl.fromTo(
                step,
                { color: paper },
                { color: gold, duration: 0.2, ease: "power2.out" },
                0.25,
              );
            }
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
      id="why"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <p
        data-why-ghost
        aria-hidden
        className="pointer-events-none absolute top-1/4 right-0 font-display text-[clamp(4rem,18vw,14rem)] leading-none font-extrabold tracking-[-0.04em] text-gold/10 uppercase select-none will-change-transform"
      >
        {why.ghost}
      </p>

      <Container className="relative">
        <SectionHeading eyebrow={why.eyebrow} title={why.title} lede={why.lede} />

        <ul data-why-track className="relative mt-16 max-w-3xl sm:mt-20">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-px bg-hairline/50 sm:left-[9px]"
          />
          <span
            data-why-progress
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gold sm:left-[9px]"
          />

          {why.points.map((point) => (
            <li
              key={point.step}
              data-why-row
              className="relative border-l-2 border-transparent py-8 pl-10 sm:pl-14"
            >
              <span
                aria-hidden
                className="absolute top-10 left-0 flex size-[15px] items-center justify-center sm:top-11 sm:size-[19px]"
              >
                <span className="block size-2 rounded-full bg-gold" />
              </span>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                <span
                  data-why-step
                  className="font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase"
                >
                  {point.step}
                </span>
                <div>
                  <h3 className="flex items-center gap-2 font-display text-3xl leading-none font-extrabold tracking-wide text-paper uppercase sm:text-4xl">
                    <EvidenceMarker
                      data-why-marker
                      className="size-4 shrink-0 text-gold"
                    />
                    {point.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{point.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
