"use client";

import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/content/faq";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function Faq() {
  const root = useRef<HTMLElement>(null);
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null);
  const panelsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const chevronsRef = useRef<Map<string, HTMLSpanElement>>(new Map());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-faq-row]", { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.fromTo(
            "[data-faq-row]",
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: { trigger: "[data-faq-list]", start: "top 82%" },
            },
          );
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  const animatePanel = useCallback((id: string, open: boolean) => {
    const panel = panelsRef.current.get(id);
    const chevron = chevronsRef.current.get(id);
    if (!panel) return;

    const reduce = prefersReducedMotion();

    if (reduce) {
      gsap.set(panel, {
        height: open ? "auto" : 0,
        autoAlpha: open ? 1 : 0,
      });
      if (chevron) gsap.set(chevron, { rotate: open ? 45 : 0 });
      ScrollTrigger.refresh();
      return;
    }

    if (open) {
      gsap.set(panel, { height: "auto", autoAlpha: 1 });
      const full = panel.offsetHeight;
      gsap.fromTo(
        panel,
        { height: 0, autoAlpha: 0 },
        {
          height: full,
          autoAlpha: 1,
          duration: 0.45,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(panel, { height: "auto" });
            ScrollTrigger.refresh();
          },
        },
      );
    } else {
      gsap.to(panel, {
        height: 0,
        autoAlpha: 0,
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => ScrollTrigger.refresh(),
      });
    }

    if (chevron) {
      gsap.to(chevron, {
        rotate: open ? 45 : 0,
        duration: 0.35,
        ease: "power3.out",
      });
    }
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const next = openId === id ? null : id;
      if (openId && openId !== next) {
        animatePanel(openId, false);
      }
      if (next) {
        animatePanel(next, true);
      } else if (openId === id) {
        animatePanel(id, false);
      }
      setOpenId(next);
    },
    [animatePanel, openId],
  );

  return (
    <section
      ref={root}
      id="faq"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          align="center"
          eyebrow={faq.eyebrow}
          title={faq.title}
          lede={faq.lede}
        />

        <ul data-faq-list className="mx-auto mt-16 max-w-3xl sm:mt-20">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li key={item.id} data-faq-row>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:py-6"
                >
                  <span className="flex gap-4 sm:gap-6">
                    <span className="mt-1 shrink-0 font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase">
                      Q.{item.id}
                    </span>
                    <span className="font-display text-2xl leading-[1.05] font-extrabold tracking-wide text-paper uppercase sm:text-3xl">
                      {item.question}
                    </span>
                  </span>
                  <span
                    ref={(el) => {
                      if (el) chevronsRef.current.set(item.id, el);
                    }}
                    aria-hidden
                    className="mt-1 inline-flex size-6 shrink-0 items-center justify-center text-gold"
                    style={{ transform: isOpen ? "rotate(45deg)" : undefined }}
                  >
                    <svg viewBox="0 0 16 16" className="size-4" fill="none">
                      <path
                        d="M8 2v12M2 8h12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  ref={(el) => {
                    if (el) panelsRef.current.set(item.id, el);
                  }}
                  className="overflow-hidden"
                  style={
                    isOpen
                      ? undefined
                      : { height: 0, opacity: 0, visibility: "hidden" as const }
                  }
                >
                  <p className="max-w-2xl pb-6 pl-10 leading-relaxed text-muted sm:pl-14">
                    {item.answer}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
