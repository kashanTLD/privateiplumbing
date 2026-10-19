"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CaseCard } from "@/components/brand/CaseCard";
import { RecentCaseCard } from "@/components/cases/RecentCaseCard";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredCase, recentCases, recentCasesPage } from "@/content/cases";
import { site } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export function RecentCasesIndex() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        { screen: "screen", reduceMotion: "(prefers-reduced-motion: reduce)" },
        (context) => {
          if (context.conditions?.reduceMotion) {
            gsap.set("[data-recent-case]", { autoAlpha: 1, y: 0 });
            return;
          }

          gsap.utils
            .toArray<HTMLElement>("[data-recent-case]", root.current)
            .forEach((card) => {
              gsap.fromTo(
                card,
                { autoAlpha: 0, y: 28 },
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.7,
                  ease: "power3.out",
                  scrollTrigger: { trigger: card, start: "top 88%" },
                },
              );
            });
        },
        root.current ?? undefined,
      );
    },
    { scope: root },
  );

  return (
    <article ref={root} className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[{ href: "/", label: "Home" }, { label: "Recent Cases" }]}
        />

        <div className="mt-10 sm:mt-14">
          <SectionHeading
            eyebrow={recentCasesPage.eyebrow}
            title={recentCasesPage.title}
            lede={recentCasesPage.lede}
          />
        </div>
      </Container>

      <section className="mt-14 bg-gold py-14 sm:mt-16 sm:py-16" aria-label="Recent case cards">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {recentCases.map((item) => (
              <li key={item.slug} className="min-w-0">
                <RecentCaseCard item={item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container>
        <section className="mt-20 sm:mt-24" aria-labelledby="featured-case">
          <Eyebrow>Featured file</Eyebrow>
          <h2
            id="featured-case"
            className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl"
          >
            Case detail
          </h2>
          <div className="mt-10">
            <CaseCard file={featuredCase} />
          </div>
        </section>

        <section
          className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16"
          aria-labelledby="recent-cases-contact"
        >
          <Eyebrow>{recentCasesPage.contactEyebrow}</Eyebrow>
          <h2
            id="recent-cases-contact"
            className="mt-3 max-w-2xl font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl"
          >
            {recentCasesPage.contactTitle}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            {recentCasesPage.contactLede}
          </p>

          <div className="mt-10 grid gap-8 bg-panel px-6 py-8 sm:grid-cols-2 sm:px-8 sm:py-10 lg:grid-cols-3">
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-gold uppercase">
                Phone
              </p>
              <a
                href={site.phoneHref}
                className={`mt-3 block font-display text-2xl leading-none font-extrabold tracking-wide text-paper transition-colors duration-300 hover:text-gold ${focus}`}
              >
                {site.phoneDisplay}
              </a>
              <p className="mt-2 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase">
                {site.phoneNote}
              </p>
            </div>
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-gold uppercase">
                Email
              </p>
              <a
                href={site.emailHref}
                className={`mt-3 inline-block whitespace-nowrap text-sm text-paper transition-colors duration-300 hover:text-gold ${focus}`}
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="font-mono text-[0.62rem] tracking-[0.2em] text-gold uppercase">
                Location
              </p>
              <p className="mt-3 text-sm text-paper">
                {site.location.addressLocality}, {site.location.addressRegion}{" "}
                {site.location.postalCode}
              </p>
              <p className="mt-1 text-sm text-muted">{site.serviceArea}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">{site.requestLabel}</Button>
            <Button href={site.phoneHref} variant="outline">
              {site.phoneDisplay}
            </Button>
          </div>
        </section>
      </Container>
    </article>
  );
}
