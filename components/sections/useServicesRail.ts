import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RailRefs = {
  root: RefObject<HTMLElement | null>;
  viewport: RefObject<HTMLDivElement | null>;
  track: RefObject<HTMLDivElement | null>;
  counter: RefObject<HTMLSpanElement | null>;
  count: number;
};

export function useServicesRail({ root, viewport, track, counter, count }: RailRefs) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 1024px)",
        },
        (context) => {
          const { desktop, reduceMotion } = context.conditions ?? {};
          const trackEl = track.current;
          const viewportEl = viewport.current;
          const rootEl = root.current;
          if (!desktop || reduceMotion || !trackEl || !viewportEl || !rootEl) return;

          const getDistance = () =>
            Math.max(1, trackEl.scrollWidth - viewportEl.offsetWidth);

          // Dedicated horizontal tween — must be what containerAnimation references.
          // A multi-child timeline breaks nested ST position mapping (_caScrollDist).
          const scrollTween = gsap.to(trackEl, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: viewportEl,
              start: "top top",
              end: () => `+=${getDistance()}`,
              pin: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!counter.current) return;
                // Map progress across card centers so the final card lands on the last index.
                const index =
                  count <= 1
                    ? 1
                    : Math.min(count, Math.round(self.progress * (count - 1)) + 1);
                counter.current.textContent = String(index).padStart(2, "0");
              },
            },
          });

          gsap.to("[data-rail-ghost]", {
            x: () => -getDistance() * 0.34,
            ease: "none",
            scrollTrigger: {
              trigger: viewportEl,
              start: "top top",
              end: () => `+=${getDistance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          const cards = gsap.utils.toArray<HTMLElement>("[data-card]", rootEl);

          cards.forEach((card) => {
            const photo = card.querySelector("[data-card-photo]");

            // Keep perspective on the card. Perspective on the moving track flips later cards.
            gsap.set(card, {
              transformPerspective: 1400,
              transformOrigin: "center center",
            });

            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  containerAnimation: scrollTween,
                  trigger: card,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              })
              .fromTo(
                card,
                { rotationY: 10, autoAlpha: 0.55 },
                { rotationY: 0, autoAlpha: 1, duration: 1, immediateRender: false },
              )
              .fromTo(
                photo,
                { xPercent: -8 },
                { xPercent: 0, duration: 1, immediateRender: false },
                0,
              )
              .to(card, { rotationY: -10, autoAlpha: 0.55, duration: 1 })
              .to(photo, { xPercent: 8, duration: 1 }, "<");

            const reveal = {
              scrollTrigger: {
                containerAnimation: scrollTween,
                trigger: card,
                start: "left 92%",
                once: true,
              },
            };

            gsap.fromTo(
              card.querySelectorAll("[data-card-title]"),
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: 0.85,
                ease: "power4.out",
                immediateRender: false,
                ...reveal,
              },
            );

            gsap.fromTo(
              card.querySelectorAll("[data-card-line]"),
              { autoAlpha: 0, y: 22 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.09,
                immediateRender: false,
                ...reveal,
              },
            );
          });

          const refresh = () => ScrollTrigger.refresh();
          const raf = requestAnimationFrame(() => requestAnimationFrame(refresh));
          const onImg = () => refresh();
          const images = trackEl.querySelectorAll("img");
          images.forEach((img) => {
            if (!img.complete) img.addEventListener("load", onImg, { once: true });
          });

          return () => {
            cancelAnimationFrame(raf);
            images.forEach((img) => img.removeEventListener("load", onImg));
            scrollTween.scrollTrigger?.kill();
            scrollTween.kill();
          };
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );
}
