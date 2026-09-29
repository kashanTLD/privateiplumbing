import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ServiceAreaGrid } from "@/components/services/ServiceAreaGrid";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { Service, ServiceArea } from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

export function ServiceAreaDetailPage({
  service,
  area,
  otherAreas,
}: {
  service: Service;
  area: ServiceArea;
  otherAreas: ServiceArea[];
}) {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[
            { href: "/services", label: "Services" },
            { href: getServiceHref(service), label: service.name },
            { label: area.name },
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
              Open file · {area.name}
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl">
              {service.name} in {area.name}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {service.summary} {area.summary}
            </p>
            {service.caseTitle ? (
              <p className="mt-5 font-serif text-lg text-gold italic">{service.caseTitle}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#contact">{site.requestLabel}</Button>
              <Button href={site.phoneHref} variant="outline">
                {site.phoneDisplay}
              </Button>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Serving {area.name} as part of {site.serviceArea}.
            </p>
          </div>
        </div>

        <section className="mt-20 grid gap-12 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16 lg:grid-cols-3 lg:gap-10">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              The evidence
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              Clues we see in {area.name}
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
              Local case work
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {service.investigation} For homes in {area.name}, we apply the same evidence-first
              method used across {site.serviceArea}.
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              The solution
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              Closing the file
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">{service.solution}</p>
          </div>
        </section>

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            Same case · other jurisdictions
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            {service.name} nearby
          </h2>
          <div className="mt-10">
            <ServiceAreaGrid service={service} areas={otherAreas} />
          </div>
          <div className="mt-10">
            <Link
              href={getServiceHref(service)}
              className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase transition-colors hover:text-gold-highlight"
            >
              ← All {service.name.toLowerCase()} areas
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
