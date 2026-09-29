"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function Close() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const title = root.current?.querySelector<HTMLElement>("[data-close-title]");
          if (!title) return;

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-close-item]", { autoAlpha: 1, y: 0 });
            return;
          }

          const split = SplitText.create(title, {
            type: "chars",
            tag: "span",
            charsClass: "hero-char",
            aria: "auto",
            smartWrap: true,
          });

          gsap.fromTo(
            split.chars,
            { yPercent: 120, autoAlpha: 0, rotationX: -60 },
            {
              yPercent: 0,
              autoAlpha: 1,
              rotationX: 0,
              duration: 0.9,
              ease: "power4.out",
              stagger: { each: 0.035, from: "start" },
              scrollTrigger: { trigger: root.current, start: "top 72%" },
            },
          );

          gsap.fromTo(
            "[data-close-item]",
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: root.current, start: "top 68%" },
            },
          );

          gsap.to("[data-close-glow]", {
            yPercent: -22,
            scale: 1.25,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });

          return () => split.revert();
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="contact"
      className="relative scroll-mt-28 overflow-hidden py-28 sm:py-40"
    >
      <div
        data-close-glow
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgb(198 161 91 / 0.22) 0%, rgb(198 161 91 / 0.06) 38%, transparent 70%)",
        }}
      />
      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <div data-close-item>
            <Eyebrow>Contact</Eyebrow>
          </div>
          <h2
            data-close-title
            className="mt-5 font-display text-[clamp(3.5rem,13vw,11rem)] leading-[0.84] font-extrabold tracking-[-0.03em] text-paper uppercase [font-kerning:none]"
          >
            Case Closed.
          </h2>
          <p
            data-close-item
            className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-muted"
          >
            Tell us what you are seeing. We will investigate it and fix it.
          </p>
          <div data-close-item className="mt-10">
            <Button href={site.phoneHref}>{site.requestLabel}</Button>
          </div>
          <a
            data-close-item
            href={site.phoneHref}
            className="mt-8 inline-block font-display text-5xl leading-none font-extrabold tracking-wide text-paper transition-colors duration-500 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:text-6xl"
          >
            {site.phoneDisplay}
          </a>
          <p
            data-close-item
            className="mt-3 font-mono text-[0.65rem] tracking-[0.16em] text-muted uppercase"
          >
            {site.phoneNote}
          </p>
          <p data-close-item className="mt-4 text-sm text-muted">
            {site.serviceArea}
          </p>
        </div>
      </Container>
    </section>
  );
}
