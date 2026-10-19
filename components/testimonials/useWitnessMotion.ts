import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const gold = "#c6a15b";

export function useWitnessMotion(root: RefObject<HTMLElement | null>) {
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
}
