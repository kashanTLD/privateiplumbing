"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Slogan } from "@/components/brand/Slogan";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { about } from "@/content/about";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const heading = root.current?.querySelector<HTMLElement>("[data-about-heading]");
          if (!heading) return;

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-about-meta]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-about-dossier]", { autoAlpha: 1, y: 0, rotate: 0 });
            gsap.set("[data-about-rule]", { scaleX: 1 });
            gsap.set("[data-about-field]", { autoAlpha: 1, y: 0 });
            return;
          }

          const split = SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            linesClass: "pb-[0.08em]",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: 0.95,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: { trigger: root.current, start: "top 80%" },
              });
            },
          });

          gsap.fromTo(
            "[data-about-meta]",
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: { trigger: root.current, start: "top 80%" },
            },
          );

          gsap.fromTo(
            "[data-about-dossier]",
            { autoAlpha: 0, y: 40, rotate: 1 },
            {
              autoAlpha: 1,
              y: 0,
              rotate: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: "[data-about-dossier]", start: "top 85%" },
            },
          );

          const paths = root.current?.querySelectorAll<SVGPathElement>(
            "[data-about-dossier] path",
          );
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
              duration: 1.1,
              ease: "power2.out",
              stagger: 0.08,
              scrollTrigger: { trigger: "[data-about-dossier]", start: "top 82%" },
            });
          }

          gsap.fromTo(
            "[data-about-rule]",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: { trigger: "[data-about-dossier]", start: "top 78%" },
            },
          );

          gsap.fromTo(
            "[data-about-field]",
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.1,
              scrollTrigger: { trigger: "[data-about-dossier]", start: "top 75%" },
            },
          );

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
      id="about"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <div data-about-meta>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </div>
            <h2
              data-about-heading
              className="mt-3 font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl"
            >
              {about.headline}
            </h2>
            <p data-about-meta className="mt-5 text-lg leading-relaxed text-muted">
              {about.lede}
            </p>
          </div>

          <article
            data-about-dossier
            className="relative bg-panel px-6 py-10 text-paper will-change-transform sm:px-10 sm:py-12"
          >
            <DossierCorners className="inset-3 text-gold" />
            <p
              data-about-field
              className="font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase"
            >
              {about.fileLabel}
            </p>
            <span data-about-rule className="my-6 block max-w-xs origin-left">
              <GoldRule />
            </span>
            <div className="space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  data-about-field
                  className="leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div data-about-field className="mt-8">
              <Slogan className="text-2xl sm:text-3xl" />
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
