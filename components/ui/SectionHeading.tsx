"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Eyebrow } from "./Eyebrow";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: "left" | "center";
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const heading =
            root.current?.querySelector<HTMLElement>("[data-heading]");
          if (!heading) return;

          if (context.conditions?.reduceMotion) {
            gsap.set("[data-heading-meta]", { autoAlpha: 1, y: 0 });
            return;
          }

          // Keep a single SplitText instance; revert on cleanup to avoid Strict Mode ghosts.
          const split = SplitText.create(heading, {
            type: "lines",
            mask: "lines",
            linesClass: "pb-[0.08em]",
            autoSplit: true,
            aria: "none",
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 115,
                duration: 0.95,
                ease: "power4.out",
                stagger: 0.1,
                scrollTrigger: { trigger: root.current, start: "top 84%" },
              });
            },
          });

          gsap.fromTo(
            "[data-heading-meta]",
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.12,
              scrollTrigger: { trigger: root.current, start: "top 84%" },
            },
          );

          return () => {
            split.revert();
          };
        },
        root.current ?? undefined,
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      {eyebrow ? (
        <div data-heading-meta>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2
        data-heading
        className="mt-3 font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl"
      >
        {title}
      </h2>
      {lede ? (
        <p data-heading-meta className="mt-5 text-lg leading-relaxed text-muted">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
