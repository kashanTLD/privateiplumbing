import type { Ref } from "react";
import { DossierCorners } from "@/components/graphics/DossierCorners";

export function HeroBackdrop({ videoRef }: { videoRef: Ref<HTMLVideoElement> }) {
  return (
    <>
      <div
        data-hero-video
        aria-hidden
        className="pointer-events-none absolute inset-[-6%] will-change-transform"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/hero-poster.jpg"
          disablePictureInPicture
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </div>
      <div
        data-hero-shade
        aria-hidden
        className="pointer-events-none absolute inset-[-18%] bg-linear-to-t from-ink/90 via-ink/35 to-ink/25"
      />
      <div data-hero-vignette aria-hidden className="vignette pointer-events-none absolute inset-0" />
      <div data-hero-frame aria-hidden className="pointer-events-none absolute inset-5">
        <DossierCorners className="inset-0 text-gold/70" />
      </div>
      <div data-hero-wash aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </>
  );
}
