import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ServiceAreaGrid } from "@/components/services/ServiceAreaGrid";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { Service, ServiceArea } from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

export function ServiceDetailPage({
  service,
  areas,
  siblings,
  relatedCards,
  relatedEyebrow = "Water heater services",
}: {
  service: Service;
  areas: ServiceArea[];
  siblings: Service[];
  relatedCards?: Service[];
  relatedEyebrow?: string;
}) {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[
            { href: "/services", label: "Services" },
            { label: service.name },
          ]}
        />

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-4/5 overflow-hidden bg-panel sm:aspect-square lg:aspect-4/5">
            <Image
              src={service.image}
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent"
            />
          </div>

          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              Case type
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl">
              {service.name}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{service.summary}</p>
            {service.caseTitle ? (
              <p className="mt-5 font-serif text-lg text-gold italic">{service.caseTitle}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#contact">{site.requestLabel}</Button>
              <Button href={site.phoneHref} variant="outline">
                {site.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>

        <section className="mt-20 grid gap-12 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16 lg:grid-cols-3 lg:gap-10">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              The evidence
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              What we look for
            </h2>
            <ul className="mt-6 space-y-3">
              {service.evidence.map((item) => (
                <li
                  key={item}
                  className="border-l border-gold/30 pl-4 text-sm leading-relaxed text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              The investigation
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              How we work the case
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">{service.investigation}</p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              The solution
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              Case closed
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">{service.solution}</p>
          </div>
        </section>

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            Service areas
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            {service.name} by area
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            We take this case across Seattle, the Eastside, and Snohomish County.
            Choose your city for a local file.
          </p>
          <div className="mt-10">
            <ServiceAreaGrid service={service} areas={areas} />
          </div>
        </section>

        {relatedCards && relatedCards.length > 0 ? (
          <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              {relatedEyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
              Related investigations
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCards.map((card, index) => {
                const number = String(index + 1).padStart(2, "0");

                return (
                  <li key={card.slug}>
                    <Link
                      href={getServiceHref(card)}
                      className="group relative flex h-full min-h-64 flex-col overflow-hidden bg-panel"
                    >
                      <div className="absolute inset-0">
                        <Image
                          src={card.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-110"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/20"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-gold/0 transition-colors duration-500 group-hover:bg-gold/15"
                        />
                      </div>
                      <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
                        <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
                          {number}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl leading-[0.9] font-extrabold tracking-[-0.01em] text-paper uppercase">
                            {card.name}
                          </h3>
                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-paper/80">
                            {card.summary}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : siblings.length > 0 ? (
          <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              Related cases
            </p>
            <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
              Other investigations
            </h2>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((sibling) => (
                <li key={sibling.slug}>
                  <Link
                    href={getServiceHref(sibling)}
                    className="block border border-gold/15 bg-panel px-5 py-4 transition-colors hover:border-gold/40 hover:bg-gold/5"
                  >
                    <span className="font-display text-xl font-extrabold tracking-[-0.01em] text-paper uppercase">
                      {sibling.name}
                    </span>
                    <span className="mt-2 block line-clamp-2 text-sm leading-relaxed text-muted">
                      {sibling.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </div>
  );
}
