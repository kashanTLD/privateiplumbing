import Image from "next/image";
import Link from "next/link";
import { Slogan } from "@/components/brand/Slogan";
import { DossierCorners } from "@/components/graphics/DossierCorners";
import { GoldRule } from "@/components/graphics/GoldRule";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { footerNav, nav, site } from "@/content/site";
import { Container } from "./Container";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

const linkClass = `block py-1.5 text-sm text-muted transition-colors duration-300 hover:text-paper ${focus}`;

const colLabel =
  "mb-4 font-mono text-[0.62rem] tracking-[0.2em] text-gold uppercase";

function SocialIcon({ id }: { id: string }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="size-[1.15rem]" role="img">
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path
          fill="#fff"
          d="M13.4 19.2v-6.5h2.2l.3-2.5h-2.5V8.6c0-.7.2-1.2 1.3-1.2h1.4V5.1c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.2v1.8H8.5v2.5h2.2v6.5h2.7Z"
        />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className="size-[1.15rem]" role="img">
        <defs>
          <radialGradient id="footer-ig" cx="0.3" cy="1.07" r="1.2">
            <stop offset="0%" stopColor="#FCEC75" />
            <stop offset="25%" stopColor="#F9A84B" />
            <stop offset="50%" stopColor="#E6683C" />
            <stop offset="75%" stopColor="#D92E7F" />
            <stop offset="100%" stopColor="#6B5CE7" />
          </radialGradient>
        </defs>
        <rect width="24" height="24" rx="6.5" fill="url(#footer-ig)" />
        <rect
          x="6.2"
          y="6.2"
          width="11.6"
          height="11.6"
          rx="3.4"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12" r="2.85" fill="none" stroke="#fff" strokeWidth="1.6" />
        <circle cx="15.85" cy="8.2" r="1" fill="#fff" />
      </svg>
    );
  }

  return null;
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-gold/20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/50 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-2xl -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(198 161 91 / 0.1) 0%, transparent 68%)",
        }}
      />

      <Container className="relative py-16 sm:py-20">
        <div className="relative bg-panel/60 px-6 py-10 sm:px-10 sm:py-12">
          <DossierCorners className="inset-3 text-gold/70" />

          <div className="flex flex-wrap items-end justify-between gap-4">
            <Eyebrow>File closed</Eyebrow>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <nav aria-label="Social">
                <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {site.social.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 font-mono text-[0.68rem] font-bold tracking-[0.2em] text-gold uppercase transition-colors duration-300 hover:text-gold-highlight ${focus}`}
                      >
                        <SocialIcon id={item.id} />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <p className="font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
                Ref · PIP-{year}
              </p>
            </div>
          </div>

          <GoldRule className="my-8 max-w-xs origin-left" />

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Link href="/" className={`inline-flex items-center gap-4 ${focus}`}>
                <Image
                  src={site.logo}
                  alt="Private I Plumbing"
                  width={1080}
                  height={1080}
                  sizes="64px"
                  className="h-14 w-14 object-contain sm:h-16 sm:w-16"
                />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-3xl leading-none font-extrabold tracking-wide text-paper uppercase sm:text-4xl">
                    Private I
                  </span>
                  <span className="mt-1.5 font-mono text-[0.68rem] tracking-[0.24em] text-gold uppercase">
                    Plumbing
                  </span>
                </span>
              </Link>

              <Slogan className="mt-6 text-xl leading-snug sm:text-2xl" />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Residential plumbing investigations across {site.serviceArea}.
                Evidence first. Cause next. Solution last.
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
              <nav aria-label="Footer">
                <p className={colLabel}>Investigate</p>
                <ul>
                  {nav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="More">
                <p className={colLabel}>Evidence</p>
                <ul>
                  {footerNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className={colLabel}>Open a case</p>
                <a
                  href={site.phoneHref}
                  className={`font-display text-2xl leading-none font-extrabold tracking-wide text-paper transition-colors duration-300 hover:text-gold sm:text-[1.75rem] ${focus}`}
                >
                  {site.phoneDisplay}
                </a>
                <p className="mt-2 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
                  {site.phoneNote}
                </p>
                <a
                  href={site.emailHref}
                  className={`mt-4 inline-block whitespace-nowrap text-[0.8rem] text-paper transition-colors duration-300 hover:text-gold sm:text-sm ${focus}`}
                >
                  {site.email}
                </a>
                <p className="mt-4 text-sm text-muted">
                  {site.location.addressLocality}, {site.location.addressRegion}{" "}
                  {site.location.postalCode}
                </p>
                <Button href={site.phoneHref} variant="outline" className="mt-6 font-mono text-[0.68rem] tracking-[0.2em] uppercase">
                  {site.requestLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-gold/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.62rem] tracking-[0.16em] text-muted uppercase">
            © {year} {site.name}
          </p>
          <p className="font-serif text-sm text-gold/80 italic">{site.slogan}</p>
        </div>
      </Container>
    </footer>
  );
}
