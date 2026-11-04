import Link from "next/link";
import { EvidenceMarker } from "@/components/graphics/EvidenceMarker";
import { Container } from "@/components/layout/Container";
import { ServiceAreaFocusMap } from "@/components/services/ServiceAreaFocusMap";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";
import type { Service, ServiceArea } from "@/lib/types";
import { getServiceAreaHref } from "@/lib/serviceRoutes";

export function AreaHubPage({
  area,
  services,
}: {
  area: ServiceArea;
  services: Service[];
}) {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <ServiceBreadcrumb
          items={[{ href: "/#areas", label: "Areas" }, { label: `${area.name} WA` }]}
        />

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              Jurisdiction
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.86] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-6xl lg:text-7xl">
              {area.name}
              <span className="text-muted"> WA</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">{area.summary}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Serving {area.name} as part of {site.serviceArea}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#contact">{site.requestLabel}</Button>
              <Button href={site.phoneHref} variant="outline">
                {site.phoneDisplay}
              </Button>
            </div>
          </div>
          <ServiceAreaFocusMap area={area} />
        </div>

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            Local files
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            Services in {area.name}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Choose the case type. Each file is the local investigation for {area.name} homes.
          </p>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={getServiceAreaHref(service, area)}
                  className="flex min-h-12 items-center gap-2 bg-panel px-3 py-3 font-mono text-[0.68rem] leading-snug tracking-[0.12em] text-paper uppercase transition-colors hover:bg-gold/10 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[0.72rem] sm:tracking-[0.16em]"
                >
                  <EvidenceMarker className="size-3.5 shrink-0 text-gold" />
                  <span>{service.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
