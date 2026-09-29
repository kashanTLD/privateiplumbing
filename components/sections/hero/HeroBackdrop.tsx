import type { Ref } from "react";
import { DossierCorners } from "@/components/graphics/DossierCorners";

export function HeroBackdrop({ videoRef }: { videoRef: Ref<HTMLVideoElement> }) {
  return (
    <>
      <div data-hero-aperture className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-hero-parallax className="absolute inset-0 will-change-transform">
          <div
            data-hero-video
            aria-hidden
            className="absolute inset-[-3%] will-change-transform"
          >
            <video
              ref={videoRef}
              className="hero-video h-full w-full object-cover"
              muted
              loop
              playsInline
              preload="auto"
              poster="/videos/hero-poster.jpg"
              disablePictureInPicture
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <div
          data-hero-shade
          aria-hidden
          className="absolute inset-[-12%] bg-linear-to-t from-ink via-ink/55 to-ink/35 will-change-transform"
        />
        <div
          data-hero-shade-deep
          aria-hidden
          className="absolute inset-0 bg-ink opacity-0"
        />
      </div>
      <div
        data-hero-vignette
        aria-hidden
        className="hero-vignette pointer-events-none absolute inset-0"
      />
      <div data-hero-frame aria-hidden className="pointer-events-none absolute inset-5">
        <DossierCorners className="inset-0 text-gold/70" />
      </div>
      <div data-hero-wash aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </>
  );
}
