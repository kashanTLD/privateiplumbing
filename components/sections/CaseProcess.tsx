"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { method } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const gold = "#c6a15b";
const strokeMuted = "#8c7340";

function randomTilt() {
  return gsap.utils.random(-20, 20);
}

export function CaseProcess() {
  const root = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const track = root.current?.querySelector<HTMLElement>("[data-step-track]");

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-step]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-step-progress]", { scaleY: 1 });
            gsap.set("[data-step-preview]", { autoAlpha: 0 });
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
            const number = step.querySelector<HTMLElement>("[data-step-number]");
            const dot = step.querySelector<HTMLElement>("[data-step-dot]");

            const tl = gsap.timeline({
              scrollTrigger: { trigger: step, start: "top 84%" },
            });

            tl.fromTo(
              step,
              { autoAlpha: 0, y: 40 },
              { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
              0,
            ).fromTo(
              number,
              { xPercent: index % 2 === 0 ? -18 : 18, autoAlpha: 0 },
              { xPercent: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
              0,
            );

            if (dot) {
              tl.fromTo(
                dot,
                { scale: 0 },
                { scale: 1, duration: 0.5, ease: "back.out(2.4)" },
                0.15,
              ).fromTo(
                dot,
                { boxShadow: "0 0 0 0 rgba(198,161,91,0.45)" },
                {
                  boxShadow: "0 0 0 10px rgba(198,161,91,0)",
                  duration: 0.55,
                  ease: "power2.out",
                },
                0.55,
              );
            }

            if (number) {
              tl.fromTo(
                number,
                { color: strokeMuted, webkitTextStrokeColor: strokeMuted },
                {
                  color: gold,
                  webkitTextStrokeColor: gold,
                  duration: 0.2,
                  ease: "power2.out",
                },
                0.2,
              ).to(
                number,
                {
                  color: "transparent",
                  webkitTextStrokeColor: strokeMuted,
                  duration: 0.35,
                  ease: "power2.out",
                },
                0.45,
              );
            }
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

          gsap.set("[data-step-preview]", { autoAlpha: 0, scale: 0.9, rotate: 0 });
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  const showPreview = contextSafe((step: HTMLElement) => {
    const el = step.querySelector<HTMLElement>("[data-step-preview]");
    if (!el) return;

    const nextTilt = randomTilt();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      {
        autoAlpha: 0,
        scale: reduce ? 1 : 0.88,
        rotate: reduce ? nextTilt : nextTilt + (nextTilt >= 0 ? 8 : -8),
      },
      {
        autoAlpha: 1,
        scale: 1,
        rotate: nextTilt,
        duration: reduce ? 0.01 : 0.42,
        ease: "power3.out",
        overwrite: true,
      },
    );
  });

  const hidePreview = contextSafe((step: HTMLElement) => {
    const el = step.querySelector<HTMLElement>("[data-step-preview]");
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(el);
    gsap.to(el, {
      autoAlpha: 0,
      scale: reduce ? 1 : 0.94,
      duration: reduce ? 0.01 : 0.26,
      ease: "power2.in",
      overwrite: true,
    });
  });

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
            <li
              key={item.step}
              data-step
              className="relative pb-16 pl-10 last:pb-0 sm:pl-16"
              onMouseEnter={(event) => showPreview(event.currentTarget)}
              onMouseLeave={(event) => hidePreview(event.currentTarget)}
            >
              <span
                data-step-dot
                aria-hidden
                className="absolute top-2 left-0 block size-[15px] rounded-full border border-gold bg-ink sm:size-[19px]"
              />

              <div
                data-step-preview
                aria-hidden
                className="pointer-events-none absolute top-0 right-0 z-20 w-[min(42vw,14rem)] origin-center -translate-y-1/2 will-change-transform sm:w-[min(36vw,18rem)] lg:right-[8%] lg:w-[min(28vw,20rem)]"
              >
                <div className="relative aspect-4/5 overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 20rem, (min-width: 640px) 18rem, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-10">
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
