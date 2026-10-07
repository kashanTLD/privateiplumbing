"use client";

import { useRef } from "react";
import { HeroBackdrop } from "@/components/sections/hero/HeroBackdrop";
import { HeroEvidence } from "@/components/sections/hero/HeroEvidence";
import { HeroFileMeta } from "@/components/sections/hero/HeroFileMeta";
import { HeroSupport } from "@/components/sections/hero/HeroSupport";
import { HeroTitle } from "@/components/sections/hero/HeroTitle";
import { useHeroMotion } from "@/components/sections/useHeroMotion";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useHeroMotion({ root, video });

  return (
    <section ref={root} className="relative min-h-svh overflow-x-clip bg-ink">
      <HeroBackdrop videoRef={video} />
      <HeroFileMeta showLogo />
      <HeroEvidence />
      <div
        data-hero-copy
        className="@container relative z-10 flex min-h-svh flex-col justify-end px-5 pt-[calc(1.5rem+min(11.5rem,22svh)+4.5rem)] pb-8 sm:px-8 sm:pb-10 lg:px-12 lg:pr-48"
      >
        <HeroTitle />
        <HeroSupport />
      </div>
    </section>
  );
}
