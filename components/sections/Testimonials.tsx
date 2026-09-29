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

const gold = "#c6a15b";

export function Testimonials() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          screen: "screen",
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-witness]", { autoAlpha: 1, y: 0, scale: 1 });
            gsap.set("[data-witness-redact]", { scaleX: 0 });
            return;
          }

          gsap.set("[data-witness-redact]", {
            scaleX: 1,
            transformOrigin: "left center",
          });

          gsap.utils.toArray<HTMLElement>("[data-witness]", root.current).forEach((card) => {
            const redacts = card.querySelectorAll<HTMLElement>("[data-witness-redact]");
            const stamp = card.querySelector<HTMLElement>("[data-witness-stamp]");

            const tl = gsap.timeline({
              scrollTrigger: { trigger: card, start: "top 85%" },
            });

            tl.fromTo(
              card,
              { autoAlpha: 0, y: 28, scale: 0.98 },
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" },
              0,
            ).to(
              redacts,
              {
                scaleX: 0,
                duration: 0.45,
                stagger: 0.08,
                ease: "power3.inOut",
                transformOrigin: "left center",
              },
              0.35,
            );

            if (stamp && context.conditions?.finePointer && contextSafe) {
              const onEnter = contextSafe(() => {
                gsap.to(stamp, {
                  rotate: 0,
                  color: gold,
                  duration: 0.35,
                  ease: "power3.out",
                  overwrite: true,
                });
              });
              const onLeave = contextSafe(() => {
                gsap.to(stamp, {
                  rotate: -3,
                  color: gold,
                  duration: 0.4,
                  ease: "power3.out",
                  overwrite: true,
                });
              });

              gsap.set(stamp, { rotate: -3, transformOrigin: "left center" });
              card.addEventListener("pointerenter", onEnter);
              card.addEventListener("pointerleave", onLeave);

              context.add(() => {
                card.removeEventListener("pointerenter", onEnter);
                card.removeEventListener("pointerleave", onLeave);
              });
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
              <p
                data-witness-stamp
                className="font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase will-change-transform"
              >
                Witness · {item.id}
                {item.placeholder ? " · Sample" : null}
              </p>
              <div className="relative mt-5">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center gap-2"
                >
                  <span
                    data-witness-redact
                    className="block h-3 origin-left bg-ink"
                  />
                  <span
                    data-witness-redact
                    className="block h-3 w-[90%] origin-left bg-ink/90"
                  />
                  <span
                    data-witness-redact
                    className="block h-3 w-[70%] origin-left bg-gold/40"
                  />
                </div>
                <blockquote className="font-serif text-xl leading-snug text-paper italic sm:text-2xl">
                  “{item.quote}”
                </blockquote>
              </div>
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
