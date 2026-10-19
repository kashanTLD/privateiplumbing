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
            <p className="font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
              Ref · PIP-{year}
            </p>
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
