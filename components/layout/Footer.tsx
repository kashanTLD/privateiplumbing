import Image from "next/image";
import Link from "next/link";
import { Slogan } from "@/components/brand/Slogan";
import { footerNav, nav, site } from "@/content/site";
import { Container } from "./Container";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-col gap-10 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className={`inline-flex items-center ${focus}`}>
            <Image
              src="/images/logo.webp"
              alt="Private I Plumbing"
              width={1080}
              height={1080}
              sizes="72px"
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </Link>
          <Slogan className="mt-5 text-2xl" />
          <p className="mt-3 text-sm text-muted">{site.serviceArea}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 sm:justify-end">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm text-muted transition-colors hover:text-paper ${focus}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <nav
            aria-label="More"
            className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end"
          >
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs text-muted/80 transition-colors hover:text-paper ${focus}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a href={site.phoneHref} className={`text-paper ${focus}`}>
            {site.phoneDisplay}
          </a>
          <p className="font-mono text-[0.65rem] tracking-[0.16em] text-muted uppercase">
            {site.phoneNote}
          </p>
        </div>
      </Container>
    </footer>
  );
}
