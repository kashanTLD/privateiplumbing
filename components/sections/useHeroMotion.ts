import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { onSiteEnter } from "@/lib/siteEnter";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const paper = "#f4efe6";
const gold = "#c6a15b";

type HeroRefs = {
  root: RefObject<HTMLElement | null>;
  video: RefObject<HTMLVideoElement | null>;
};

type ContextSafe = <T extends (...args: never[]) => unknown>(fn: T) => T;

const revealTargets =
  "[data-hero-slogan], [data-hero-lede], [data-hero-action], [data-hero-evidence], [data-hero-meta]";

export function useHeroMotion({ root, video }: HeroRefs) {
  useGSAP(
    (_, contextSafe) => {
      const rootEl = root.current;
      if (!rootEl || !contextSafe) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          screen: "screen",
          reduceMotion: "(prefers-reduced-motion: reduce)",
          finePointer: "(hover: hover) and (pointer: fine)",
          desktop: "(min-width: 768px)",
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          const finePointer = Boolean(context.conditions?.finePointer);
          const desktop = Boolean(context.conditions?.desktop);
          const videoEl = video.current;

          if (reduceMotion) {
            gsap.set("[data-hero-reveal]", { autoAlpha: 1, y: 0, yPercent: 0 });
            gsap.set("[data-hero-rule]", { scaleX: 1 });
            if (videoEl) {
              videoEl.pause();
              videoEl.preload = "metadata";
            }
            return;
          }

          const paths = prepareFrame(rootEl);
          const cleanups: Array<() => void> = [];

          gsap.set("[data-hero-mask]", { overflow: "hidden" });
          gsap.set("[data-hero-line]", { autoAlpha: 0 });
          gsap.set("[data-hero-rule]", { scaleX: 0, transformOrigin: "left center" });
          gsap.set(revealTargets, { autoAlpha: 0, y: 16 });
          gsap.set("[data-hero-video]", { scaleX: 1.06, scaleY: 1.06 });

          // Pin immediately so later sections measure start/end with this spacer.
          bindVideoPlayback(rootEl, videoEl);
          if (desktop) bindPinnedScroll(rootEl);

          let splits: SplitText[] = [];
          let cancelled = false;

          const play = () => {
            if (cancelled || context.isReverted) return;
            void document.fonts.ready.then(() => {
              if (cancelled || context.isReverted) return;
              context.add(() => {
                const split = splitTitle(rootEl);
                splits = split.splits;
                gsap.set("[data-hero-line]", { autoAlpha: 1 });
                if (split.chars.length) {
                  gsap.set(split.chars, { yPercent: 108, autoAlpha: 0 });
                }

                const intro = bindIntro(split.lines, paths);
                intro.eventCallback("onComplete", () => {
                  if (cancelled || context.isReverted) return;
                  ScrollTrigger.refresh();
                  if (!finePointer) return;
                  context.add(() => {
                    const hover = bindTitleHover(rootEl, split.chars, contextSafe);
                    if (hover) cleanups.push(hover);
                  });
                });
                ScrollTrigger.sort();
                ScrollTrigger.refresh();
              });
            });
          };

          const stop = onSiteEnter(play);

          return () => {
            cancelled = true;
            stop();
            cleanups.forEach((cleanup) => cleanup());
            splits.forEach((split) => split.revert());
          };
        },
        rootEl,
      );
    },
    { scope: root },
  );
}

function bindVideoPlayback(rootEl: HTMLElement, video: HTMLVideoElement | null) {
  const playVideo = () => {
    if (!video) return;
    void video.play().catch(() => undefined);
  };

  ScrollTrigger.create({
    trigger: rootEl,
    start: "top bottom",
    end: "bottom top",
    onEnter: playVideo,
    onEnterBack: playVideo,
    onLeave: () => video?.pause(),
    onLeaveBack: () => video?.pause(),
  });
  playVideo();
}

function prepareFrame(rootEl: HTMLElement) {
  const paths = gsap.utils.toArray<SVGPathElement>("[data-hero-frame] path", rootEl);
  paths.forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  });
  return paths;
}

function splitTitle(rootEl: HTMLElement) {
  const splits: SplitText[] = [];
  const lines: HTMLElement[][] = [];

  gsap.utils.toArray<HTMLElement>("[data-hero-line]", rootEl).forEach((line) => {
    const split = SplitText.create(line, {
      type: "chars",
      tag: "span",
      charsClass: "hero-char",
      aria: "auto",
      smartWrap: true,
    });
    splits.push(split);
    lines.push(split.chars as HTMLElement[]);
  });

  return { splits, lines, chars: lines.flat() };
}

function bindIntro(lines: HTMLElement[][], paths: SVGPathElement[]) {
  const timeline = gsap.timeline({ defaults: { ease: "power4.out" } });

  if (paths.length) {
    timeline.to(paths, { strokeDashoffset: 0, duration: 0.55, stagger: 0.04 }, 0);
  }

  timeline.fromTo(
    "[data-hero-rule]",
    { scaleX: 0 },
    { scaleX: 1, duration: 0.6, transformOrigin: "left center" },
    0,
  );

  timeline.fromTo(
    "[data-hero-video]",
    { scaleX: 1.06, scaleY: 1.06 },
    { scaleX: 1, scaleY: 1, duration: 1.2 },
    0,
  );

  lines.forEach((chars, index) => {
    if (!chars.length) return;
    const at = index === 0 ? 0.2 : 0.36;
    timeline.fromTo(
      chars,
      { yPercent: 108, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.8, stagger: 0.022 },
      at,
    );
    timeline.fromTo(
      chars,
      { color: gold },
      { color: paper, duration: 0.12, stagger: 0.022 },
      at,
    );
  });

  timeline.fromTo(
    revealTargets,
    { y: 16, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" },
    0.85,
  );

  timeline.set("[data-hero-mask]", { overflow: "visible" }, 1.32);

  return timeline;
}

function bindTitleHover(rootEl: HTMLElement, chars: HTMLElement[], contextSafe: ContextSafe) {
  const title = rootEl.querySelector<HTMLElement>("[data-hero-title]");
  if (!title || !chars.length) return;

  const ease = "power3.out";
  const yTo = chars.map((char) => gsap.quickTo(char, "y", { duration: 0.32, ease }));
  const scaleXTo = chars.map((char) => gsap.quickTo(char, "scaleX", { duration: 0.32, ease }));
  const scaleYTo = chars.map((char) => gsap.quickTo(char, "scaleY", { duration: 0.32, ease }));
  const local = chars.map(() => ({ x: 0, y: 0 }));
  const tint = chars.map(() => paper);
  const resting = chars.map(() => true);
  const radius = 140;
  let origin = { left: 0, top: 0 };
  let activeIndex = -1;
  let frame = 0;
  let nextX = 0;
  let nextY = 0;

  const measure = () => {
    const rect = title.getBoundingClientRect();
    origin = { left: rect.left, top: rect.top };
    chars.forEach((char, index) => {
      const box = char.getBoundingClientRect();
      local[index] = {
        x: box.left + box.width / 2 - origin.left,
        y: box.top + box.height / 2 - origin.top,
      };
    });
  };

  measure();
  const later = gsap.delayedCall(0.6, measure);
  let resizeCall: gsap.core.Tween | null = null;

  const paint = (index: number, bloom: number) => {
    if (bloom === 0 && resting[index]) return;
    resting[index] = bloom === 0;
    yTo[index]?.(-10 * bloom);
    const scale = 1 + 0.05 * bloom;
    scaleXTo[index]?.(scale);
    scaleYTo[index]?.(scale);
    const color = bloom > 0.4 ? gold : paper;
    const char = chars[index];
    if (char && tint[index] !== color) {
      tint[index] = color;
      char.style.color = color;
    }
  };

  const apply = () => {
    frame = 0;
    const px = nextX - origin.left;
    const py = nextY - origin.top;
    let nearest = 0;
    let nearestDist = Number.POSITIVE_INFINITY;

    chars.forEach((_, index) => {
      const dist = Math.hypot(px - local[index].x, py - local[index].y);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = index;
      }
      paint(index, dist < radius ? 1 - dist / radius : 0);
    });

    activeIndex = nearest;
  };

  const onMove = contextSafe((event: PointerEvent) => {
    nextX = event.clientX;
    nextY = event.clientY;
    if (!frame) frame = requestAnimationFrame(apply);
  });

  const onLeave = contextSafe(() => {
    const from = activeIndex < 0 ? "center" : activeIndex;
    activeIndex = -1;
    chars.forEach((_, index) => {
      tint[index] = paper;
      resting[index] = true;
    });
    gsap.to(chars, {
      y: 0,
      scaleX: 1,
      scaleY: 1,
      color: paper,
      duration: 0.4,
      ease: "power3.out",
      stagger: { each: 0.012, from },
      overwrite: true,
    });
  });

  const onResize = () => {
    resizeCall?.kill();
    resizeCall = gsap.delayedCall(0.12, measure);
  };

  title.addEventListener("pointermove", onMove);
  title.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(frame);
    later.kill();
    resizeCall?.kill();
    title.removeEventListener("pointermove", onMove);
    title.removeEventListener("pointerleave", onLeave);
    window.removeEventListener("resize", onResize);
  };
}

function bindPinnedScroll(rootEl: HTMLElement) {
  const titleLines = gsap.utils.toArray<HTMLElement>("[data-hero-line]", rootEl);
  const timeline = gsap.timeline({
    defaults: { ease: "none", immediateRender: false },
    scrollTrigger: {
      trigger: rootEl,
      start: "top top",
      end: "+=140%",
      scrub: 0.7,
      pin: true,
      invalidateOnRefresh: true,
    },
  });

  timeline.fromTo(
    "[data-hero-video]",
    { scaleX: 1, scaleY: 1, yPercent: 0 },
    { scaleX: 1.08, scaleY: 1.08, yPercent: 6, duration: 0.55, immediateRender: false },
    0.2,
  );

  if (titleLines[0]) {
    timeline.fromTo(
      titleLines[0],
      { xPercent: 0 },
      { xPercent: -6, duration: 0.6, immediateRender: false },
      0.25,
    );
  }

  if (titleLines[1]) {
    timeline.fromTo(
      titleLines[1],
      { xPercent: 0 },
      { xPercent: 8, duration: 0.6, immediateRender: false },
      0.25,
    );
  }

  timeline
    .fromTo(
      "[data-hero-title]",
      { yPercent: 0 },
      { yPercent: -12, duration: 0.6, immediateRender: false },
      0.25,
    )
    .fromTo(
      "[data-hero-echo]",
      { autoAlpha: 0, x: 0, y: 0, skewX: 0 },
      {
        autoAlpha: 0.8,
        x: 22,
        y: 10,
        skewX: -4,
        transformOrigin: "0% 100%",
        duration: 0.6,
        immediateRender: false,
      },
      0.25,
    )
    .fromTo(
      "[data-hero-meta], [data-hero-support], [data-hero-evidence]",
      { autoAlpha: 1, y: 0 },
      { autoAlpha: 0, y: 14, duration: 0.3, immediateRender: false },
      0.15,
    )
    .fromTo(
      "[data-hero-wash]",
      { autoAlpha: 0 },
      { autoAlpha: 0.7, duration: 0.3, immediateRender: false },
      0.7,
    );
}
