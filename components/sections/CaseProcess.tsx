"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { method } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CaseProcess() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const track = root.current?.querySelector<HTMLElement>("[data-step-track]");

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-step]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-step-progress]", { scaleY: 1 });
            return;
          }

          if (track) {
            gsap.fromTo(
              "[data-step-progress]",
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

          gsap.utils.toArray<HTMLElement>("[data-step]", root.current).forEach((step, index) => {
            gsap
              .timeline({ scrollTrigger: { trigger: step, start: "top 84%" } })
              .fromTo(
                step,
                { autoAlpha: 0, y: 40 },
                { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
                0,
              )
              .fromTo(
                step.querySelector("[data-step-number]"),
                { xPercent: index % 2 === 0 ? -18 : 18, autoAlpha: 0 },
                { xPercent: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
                0,
              )
              .fromTo(
                step.querySelector("[data-step-dot]"),
                { scale: 0 },
                { scale: 1, duration: 0.5, ease: "back.out(2.4)" },
                0.15,
              );
          });

          gsap.to("[data-step-number]", {
            yPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: track,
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
      id="method"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="The path"
          title="How a case works"
          lede="Evidence, then the cause, then the repair. The same order on every call."
        />

        <ol data-step-track className="relative mt-20 sm:mt-24">
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-px bg-hairline/50 sm:left-[9px]"
          />
          <span
            data-step-progress
            aria-hidden
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-gold sm:left-[9px]"
          />

          {method.map((item) => (
            <li key={item.step} data-step className="relative pb-16 pl-10 last:pb-0 sm:pl-16">
              <span
                data-step-dot
                aria-hidden
                className="absolute top-2 left-0 block size-[15px] rounded-full border border-gold bg-ink sm:size-[19px]"
              />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-10">
                <span
                  data-step-number
                  aria-hidden
                  className="block font-display text-6xl leading-[0.8] font-extrabold tracking-[-0.02em] text-transparent sm:text-8xl lg:text-9xl [-webkit-text-stroke:1px_#8c7340]"
                >
                  {item.step}
                </span>
                <div className="max-w-xl">
                  <h3 className="font-display text-4xl leading-none font-extrabold tracking-wide text-paper uppercase sm:text-5xl">
                    {item.label}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
