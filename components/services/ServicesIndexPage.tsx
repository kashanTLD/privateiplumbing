import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { servicesIndex } from "@/content/services";
import { site } from "@/content/site";
import type { Service } from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

export function ServicesIndexPage({ services }: { services: Service[] }) {
  return (
    <div className="pt-28 pb-24 sm:pt-36 sm:pb-32">
      <Container>
        <SectionHeading
          eyebrow={servicesIndex.eyebrow}
          title={servicesIndex.title}
          lede={servicesIndex.lede}
        />

        <ul className="mt-16 grid gap-6 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <li key={service.slug}>
                <Link
                  href={getServiceHref(service)}
                  className="group relative flex h-full min-h-72 flex-col overflow-hidden bg-panel"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={service.image}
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

                  <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                    <span className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
                      {number}
                    </span>
                    <div>
                      <h2 className="font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.01em] text-paper uppercase">
                        {service.name}
                      </h2>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-paper/80">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-gold/20 pt-10 sm:mt-20 sm:flex-row sm:items-end">
          <p className="max-w-md text-sm leading-relaxed text-muted">
            {servicesIndex.closingNote}
          </p>
          <Button href="/#contact">{site.requestLabel}</Button>
        </div>
      </Container>
    </div>
  );
}
