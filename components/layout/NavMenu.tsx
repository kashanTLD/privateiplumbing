"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Slogan } from "@/components/brand/Slogan";
import { nav, site } from "@/content/site";
import { getSmoothScroll } from "@/lib/smoothScroll";

gsap.registerPlugin(useGSAP);

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const swap =
  "block transition-transform duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)]";

export function NavMenu() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => setMounted(true), []);

  useGSAP(
    () => {
      const root = overlay.current;
      if (!root) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scale = reduceMotion ? 0 : 1;

      const tl = gsap
        .timeline({ paused: true, defaults: { ease: "power4.inOut" } })
        .set(root, { pointerEvents: "auto", autoAlpha: 1 }, 0)
        .fromTo(
          "[data-menu-backdrop]",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.45 * scale },
          0,
        )
        .fromTo(
          "[data-menu-sheet]",
          { xPercent: 100 },
          { xPercent: 0, duration: 0.62 * scale },
          0,
        )
        .fromTo(
          "[data-menu-edge]",
          { scaleY: 0 },
          { scaleY: 1, duration: 0.55 * scale, ease: "power3.out" },
          0.18 * scale,
        )
        .fromTo(
          "[data-menu-line]",
          { yPercent: 118 },
          { yPercent: 0, duration: 0.55 * scale, stagger: 0.05 * scale, ease: "power3.out" },
          0.28 * scale,
        )
        .fromTo(
          "[data-menu-meta]",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.45 * scale, stagger: 0.07 * scale, ease: "power3.out" },
          0.42 * scale,
        )
        .fromTo(
          "[data-menu-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.5 * scale, stagger: 0.04 * scale, ease: "power3.out" },
          0.34 * scale,
        );

      timeline.current = tl;
      return () => {
        timeline.current = null;
      };
    },
    { scope: overlay, dependencies: [mounted] },
  );

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;

    document.documentElement.classList.toggle("menu-open", open);

    if (open) {
      tl.play();
      getSmoothScroll()?.stop();
    } else {
      tl.reverse();
      getSmoothScroll()?.start();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove("menu-open");
      getSmoothScroll()?.start();
    },
    [],
  );

  const goTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    setOpen(false);

    const [path, hash] = href.split("#");
    const onHome = window.location.pathname === "/";

    if (onHome && (!path || path === "/") && !hash) {
      event.preventDefault();
      const lenis = getSmoothScroll();
      lenis?.start();
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0 });
      window.history.replaceState(null, "", "/");
      return;
    }

    if (!hash || (path !== "/" && path !== "") || !onHome) return;

    const target = document.getElementById(hash);
    if (!target) return;

    event.preventDefault();
    const lenis = getSmoothScroll();
    lenis?.start();
    if (lenis) lenis.scrollTo(target, { offset: -96 });
    else target.scrollIntoView({ block: "start" });
    window.history.replaceState(null, "", `#${hash}`);
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((value) => !value)}
        className={`group relative z-70 flex items-center gap-3 border border-gold/55 bg-ink/40 px-3.5 py-2.5 backdrop-blur-sm transition-[border-color,background-color] duration-500 hover:border-gold hover:bg-gold/10 ${focus} ${
          open ? "border-gold bg-gold/10" : ""
        }`}
      >
        <span className="relative h-[0.85rem] overflow-hidden font-mono text-[0.68rem] tracking-[0.22em] text-paper uppercase">
          <span
            className={`block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? "-translate-y-full" : "translate-y-0"
            }`}
          >
            Menu
          </span>
          <span
            aria-hidden
            className={`absolute inset-0 block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? "translate-y-0" : "translate-y-full"
            }`}
          >
            Close
          </span>
        </span>
        <span aria-hidden className="relative h-3.5 w-6">
          <span
            className={`absolute top-0 left-0 h-px w-full origin-center bg-gold transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? "translate-y-[6.5px] rotate-45" : "group-hover:scale-x-75"
            }`}
          />
          <span
            className={`absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gold transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100 group-hover:translate-x-1"
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 h-px w-full origin-center bg-gold transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? "translate-y-[-6.5px] -rotate-45" : "group-hover:scale-x-50"
            }`}
          />
        </span>
      </button>

      {mounted
        ? createPortal(
            <div
              ref={overlay}
              id="site-menu"
              aria-hidden={!open}
              className="pointer-events-none invisible fixed inset-0 z-60 opacity-0"
            >
              <button
                type="button"
                data-menu-backdrop
                aria-label="Close menu"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="absolute inset-0 bg-ink/75 backdrop-blur-[2px]"
              />

              <aside
                data-menu-sheet
                className="absolute inset-y-0 right-0 flex w-[min(100%,22rem)] flex-col overflow-hidden bg-panel sm:w-104"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 55% at 100% 0%, rgb(198 161 91 / 0.12), transparent 55%), linear-gradient(180deg, rgb(20 20 20) 0%, rgb(9 9 9) 100%)",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgb(198 161 91 / 0.55) 1px, transparent 1px), linear-gradient(90deg, rgb(198 161 91 / 0.55) 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />
                <span
                  data-menu-edge
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-px origin-top bg-gold"
                />

                <div className="relative flex h-full flex-col px-6 pt-24 pb-8 sm:px-8 sm:pb-10">
                  <nav aria-label="Primary" className="flex-1">
                    <ul>
                      {nav.map((item, index) => (
                        <li key={item.href} className="overflow-hidden">
                          <span data-menu-line className="block">
                            <Link
                              href={item.href}
                              onClick={(event) => goTo(event, item.href)}
                              tabIndex={open ? 0 : -1}
                              className={`group flex items-baseline gap-4 py-3.5 ${focus}`}
                            >
                              <span className="w-6 shrink-0 font-mono text-[0.62rem] tracking-[0.2em] text-gold/70 transition-colors duration-500 group-hover:text-gold">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="relative block overflow-hidden font-display text-[2.15rem] leading-[0.92] font-extrabold tracking-[-0.02em] uppercase sm:text-[2.45rem]">
                                <span className={`${swap} text-paper group-hover:-translate-y-full`}>
                                  {item.label}
                                </span>
                                <span
                                  aria-hidden
                                  className={`${swap} absolute inset-0 translate-y-full text-gold group-hover:translate-y-0`}
                                >
                                  {item.label}
                                </span>
                              </span>
                            </Link>
                          </span>
                          <span
                            data-menu-rule
                            aria-hidden
                            className="block h-px w-full origin-left bg-gold/20"
                          />
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="mt-8 flex flex-col gap-6 border-t border-gold/25 pt-6">
                    <div data-menu-meta>
                      <Slogan className="text-lg leading-snug sm:text-xl" />
                      <p className="mt-2 font-mono text-[0.62rem] tracking-[0.16em] text-muted uppercase">
                        {site.serviceArea}
                      </p>
                    </div>
                    <div data-menu-meta className="flex flex-col gap-4">
                      <div>
                        <a
                          href={site.phoneHref}
                          tabIndex={open ? 0 : -1}
                          className={`font-display text-[1.75rem] leading-none font-extrabold tracking-wide text-paper transition-colors hover:text-gold sm:text-3xl ${focus}`}
                        >
                          {site.phoneDisplay}
                        </a>
                        <p className="mt-1.5 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
                          {site.phoneNote}
                        </p>
                      </div>
                      <Link
                        href="/#contact"
                        onClick={(event) => goTo(event, "/#contact")}
                        tabIndex={open ? 0 : -1}
                        className={`inline-flex w-fit items-center border border-gold/80 px-5 py-3 font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink ${focus}`}
                      >
                        {site.requestLabel}
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
