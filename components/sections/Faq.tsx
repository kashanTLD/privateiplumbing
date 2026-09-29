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
  const ticksRef = useRef<Map<string, HTMLSpanElement>>(new Map());

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-faq-row]", { autoAlpha: 1, y: 0 });
            gsap.set("[data-faq-redact]", { scaleX: 0 });
            gsap.set("[data-faq-tick]", { scaleY: 0 });
            return;
          }

          gsap.set("[data-faq-tick]", { scaleY: 0, transformOrigin: "top center" });

          const initial = faq.items[0]?.id;
          gsap.utils.toArray<HTMLElement>("[data-faq-row]", root.current).forEach((row) => {
            const panel = row.querySelector<HTMLElement>("[role='region']");
            const redact = row.querySelectorAll("[data-faq-redact]");
            const id = panel?.id.replace("faq-panel-", "");
            const open = id === initial;
            gsap.set(redact, {
              scaleX: open ? 0 : 1,
              transformOrigin: "left center",
            });
          });

          if (initial) {
            const tick = ticksRef.current.get(initial);
            if (tick) gsap.set(tick, { scaleY: 1 });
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
    const tick = ticksRef.current.get(id);
    if (!panel) return;

    const redact = panel.querySelectorAll<HTMLElement>("[data-faq-redact]");
    const reduce = prefersReducedMotion();

    if (reduce) {
      gsap.set(panel, {
        height: open ? "auto" : 0,
        autoAlpha: open ? 1 : 0,
      });
      if (chevron) gsap.set(chevron, { rotate: open ? 45 : 0 });
      if (tick) gsap.set(tick, { scaleY: open ? 1 : 0 });
      gsap.set(redact, { scaleX: 0 });
      ScrollTrigger.refresh();
      return;
    }

    if (open) {
      gsap.set(panel, { height: "auto", autoAlpha: 1 });
      gsap.set(redact, { scaleX: 1, transformOrigin: "left center" });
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
      gsap.to(redact, {
        scaleX: 0,
        duration: 0.35,
        stagger: 0.05,
        ease: "power3.inOut",
        transformOrigin: "left center",
      });
      if (tick) {
        gsap.to(tick, {
          scaleY: 1,
          duration: 0.35,
          ease: "power3.out",
          transformOrigin: "top center",
        });
      }
    } else {
      if (tick) {
        gsap.to(tick, {
          scaleY: 0,
          duration: 0.3,
          ease: "power3.inOut",
          transformOrigin: "top center",
        });
      }
      gsap.to(panel, {
        height: 0,
        autoAlpha: 0,
        duration: 0.4,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(redact, { scaleX: 1, transformOrigin: "left center" });
          ScrollTrigger.refresh();
        },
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
              <li key={item.id} data-faq-row className="relative">
                <span
                  data-faq-tick
                  ref={(el) => {
                    if (el) ticksRef.current.set(item.id, el);
                  }}
                  aria-hidden
                  className="absolute top-5 bottom-5 left-0 w-px origin-top bg-gold sm:top-6 sm:bottom-6"
                  style={{ transform: isOpen ? "scaleY(1)" : "scaleY(0)" }}
                />
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-start justify-between gap-4 py-5 pl-3 text-left transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:py-6"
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
                  <div className="relative max-w-2xl pb-6 pl-10 sm:pl-14">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-10 top-1 bottom-6 flex flex-col justify-center gap-2.5 sm:inset-x-14"
                    >
                      <span
                        data-faq-redact
                        className="block h-2.5 origin-left bg-ink/90"
                        style={{ transform: isOpen ? "scaleX(0)" : "scaleX(1)" }}
                      />
                      <span
                        data-faq-redact
                        className="block h-2.5 w-[88%] origin-left bg-gold/35"
                        style={{ transform: isOpen ? "scaleX(0)" : "scaleX(1)" }}
                      />
                      <span
                        data-faq-redact
                        className="block h-2.5 w-[72%] origin-left bg-ink/80"
                        style={{ transform: isOpen ? "scaleX(0)" : "scaleX(1)" }}
                      />
                    </div>
                    <p className="leading-relaxed text-muted">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
