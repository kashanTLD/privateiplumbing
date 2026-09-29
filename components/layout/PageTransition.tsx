"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Slogan } from "@/components/brand/Slogan";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { notifyPathname, startPageTransition } from "@/lib/pageTransition";

export function PageTransition() {
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const navigate = useRef(router.push);

  useEffect(() => {
    navigate.current = router.push;
  }, [router]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    return startPageTransition(el, (href) => navigate.current(href));
  }, []);

  useEffect(() => {
    notifyPathname(pathname);
  }, [pathname]);

  return (
    <div
      ref={root}
      data-loader
      className="site-loader"
      role="status"
      aria-live="polite"
      aria-label="Opening the file"
    >
      <div aria-hidden className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.06]" />
      <div data-loader-frame className="pointer-events-none absolute inset-5">
        <DossierCorners className="inset-0 text-gold/70" />
      </div>
      <div className="relative flex h-full flex-col px-5 py-10 sm:px-8 lg:px-12">
        <p data-loader-reveal className="font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          {hero.fileLabel}
        </p>
        <div className="flex flex-1 flex-col justify-center">
          <p data-loader-reveal className="font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase">
            Opening the file
          </p>
          <p
            data-loader-reveal
            className="mt-4 font-display text-[clamp(3.5rem,10vw,8rem)] leading-[0.8] font-extrabold tracking-[-0.035em] text-paper uppercase"
          >
            Private I
            <span className="block">Plumbing</span>
          </p>
          <div data-loader-reveal className="mt-5">
            <Slogan className="text-2xl sm:text-3xl" />
          </div>
          <span data-loader-rule aria-hidden className="mt-8 block h-px w-full max-w-xs bg-gold" />
        </div>
        <p data-loader-reveal className="font-mono text-[0.68rem] tracking-[0.18em] text-gold uppercase">
          {site.serviceArea}
        </p>
      </div>
    </div>
  );
}
