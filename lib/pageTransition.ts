import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { markSiteEnter } from "@/lib/siteEnter";
import { getSmoothScroll } from "@/lib/smoothScroll";

gsap.registerPlugin(ScrollTrigger);

type Navigate = (href: string) => void;

let loader: HTMLElement | null = null;
let navigate: Navigate | null = null;
let timeline: gsap.core.Animation | null = null;
let finishTimeline = () => {};
let transitioning = false;
let lastPath: string | null = null;
let chain: Promise<void> = Promise.resolve();

const shells = "header, main, footer";

export function startPageTransition(el: HTMLElement, go: Navigate) {
  loader = el;
  navigate = go;
  let stopped = false;
  let destroy = () => {
    stopped = true;
  };

  chain = chain.then(async () => {
    if (stopped) return;
    const { default: barba } = await import("@barba/core");
    if (stopped) return;

    try {
      barba.destroy();
    } catch {
      // First boot has nothing to destroy.
    }

    const session = { cancelled: false };
    try {
      barba.init({
        logLevel: "off",
        prefetchIgnore: true,
        cacheIgnore: true,
        preventRunning: true,
        // Next.js owns the document. Barba swapping innerHTML would drop React.
        prevent: () => true,
        transitions: [
          {
            name: "case-file",
            once: () => runLoader(el, () => stopped || session.cancelled),
            leave: () => coverIn(el),
            enter: () => coverOut(el),
          },
        ],
      });
    } catch {
      gsap.set(el, { autoAlpha: 0 });
      markSiteEnter();
      releasePage();
      return;
    }

    document.addEventListener("click", onClick, true);
    destroy = () => {
      stopped = true;
      session.cancelled = true;
      finishTimeline();
      timeline?.kill();
      document.removeEventListener("click", onClick, true);
      try {
        barba.destroy();
      } catch {
        // Already destroyed.
      }
      releasePage();
    };
  });

  return () => destroy();
}

export function notifyPathname(pathname: string) {
  if (lastPath === null) {
    lastPath = pathname;
    return;
  }
  if (lastPath === pathname) return;
  lastPath = pathname;
  resetScroll();
  const el = loader;
  if (!el) return;
  void coverOut(el).then(() => {
    transitioning = false;
  });
}

function onClick(event: MouseEvent) {
  if (transitioning || event.defaultPrevented) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

  const target = event.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest("a");
  if (!(anchor instanceof HTMLAnchorElement)) return;

  const href = nextRoute(anchor);
  if (!href || !navigate || !loader) return;

  event.preventDefault();
  transitioning = true;
  const el = loader;
  void coverIn(el).then(() => {
    resetScroll();
    navigate?.(href);
  });
}

function resetScroll() {
  const lenis = getSmoothScroll();
  lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

function nextRoute(anchor: HTMLAnchorElement) {
  if ((anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return null;

  const href = anchor.getAttribute("href");
  if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) return null;

  let url: URL;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }

  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null;
  return `${url.pathname}${url.search}${url.hash}`;
}

async function runLoader(el: HTMLElement, isCancelled: () => boolean) {
  try {
    await openLoader(el, isCancelled);
  } catch {
    if (isCancelled()) return;
    gsap.set(el, { autoAlpha: 0 });
    markSiteEnter();
    releasePage();
  }
}

async function openLoader(el: HTMLElement, isCancelled: () => boolean) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(el, { autoAlpha: 0 });
    markSiteEnter();
    releasePage();
    return;
  }

  gsap.ticker.wake();
  lockPage();
  prepareStrokes(el);

  const opening = gsap.timeline({ defaults: { ease: "power4.out" } });
  timeline = opening;
  const paths = strokes(el);
  const reveals = gsap.utils.toArray<HTMLElement>("[data-loader-reveal]", el);
  const rule = el.querySelector<HTMLElement>("[data-loader-rule]");

  opening.set(el, { autoAlpha: 1, yPercent: 0 });
  if (paths.length) {
    opening.to(paths, { strokeDashoffset: 0, duration: 0.55, stagger: 0.04 }, 0);
  }
  if (rule) {
    opening.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.9, transformOrigin: "left center" }, 0.12);
  }
  if (reveals.length) {
    opening.fromTo(reveals, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08 }, 0.18);
  }

  await Promise.race([
    Promise.all([timelineDone(opening), fontReady()]),
    wait(1800),
  ]);
  if (isCancelled()) return;

  markSiteEnter();
  const closed = await Promise.race([coverOut(el).then(() => true), wait(1000).then(() => false)]);
  if (isCancelled()) return;
  if (!closed) {
    gsap.set(el, { autoAlpha: 0, yPercent: -100 });
    el.setAttribute("aria-hidden", "true");
    releasePage();
  }
}

function fontReady() {
  const ready = document.fonts?.ready ?? Promise.resolve();
  return Promise.race([ready, wait(1200)]);
}

function coverIn(el: HTMLElement) {
  lockPage();
  el.style.pointerEvents = "auto";
  el.removeAttribute("aria-hidden");
  const tween = gsap.fromTo(
    el,
    { yPercent: -100, autoAlpha: 1 },
    { yPercent: 0, duration: 0.65, ease: "power4.inOut", overwrite: true },
  );
  timeline = tween;
  return timelineDone(tween);
}

function coverOut(el: HTMLElement) {
  clearInert();
  el.style.pointerEvents = "none";
  const tween = gsap.to(el, {
    yPercent: -100,
    duration: 0.75,
    ease: "power4.inOut",
    overwrite: true,
  });
  timeline = tween;
  return timelineDone(tween).then(() => {
    if (tween.progress() < 0.99) return;
    el.setAttribute("aria-hidden", "true");
    releasePage();
  });
}

function timelineDone(tween: gsap.core.Timeline | gsap.core.Tween) {
  return new Promise<void>((resolve) => {
    finishTimeline = resolve;
    tween.eventCallback("onComplete", resolve);
    tween.eventCallback("onInterrupt", resolve);
  });
}

function prepareStrokes(el: HTMLElement) {
  strokes(el).forEach((path) => {
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
  });
}

function strokes(el: HTMLElement) {
  return gsap.utils.toArray<SVGPathElement>("[data-loader-frame] path", el);
}

function lockPage() {
  document.documentElement.classList.add("is-loading");
  getSmoothScroll()?.stop();
  document.querySelectorAll(shells).forEach((node) => node.setAttribute("inert", ""));
}

function clearInert() {
  document.querySelectorAll(shells).forEach((node) => node.removeAttribute("inert"));
}

function releasePage() {
  clearInert();
  document.documentElement.classList.remove("is-loading");
  getSmoothScroll()?.start();
  requestAnimationFrame(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
