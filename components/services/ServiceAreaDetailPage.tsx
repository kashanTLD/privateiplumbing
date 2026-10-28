import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { ServiceAreaFaqList } from "@/components/services/ServiceAreaFaqList";
import { ServiceAreaFocusMap } from "@/components/services/ServiceAreaFocusMap";
import { ServiceAreaGrid } from "@/components/services/ServiceAreaGrid";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import {
  createServiceAreaInterlinkRenderer,
  type ServiceAreaInterlinkRenderer,
} from "@/components/services/serviceAreaRichText";
import { Button } from "@/components/ui/Button";
import { serviceAreaPageUi } from "@/content/service-area-pages";
import { site } from "@/content/site";
import type {
  Service,
  ServiceArea,
  ServiceAreaCta,
  ServiceAreaPageContent,
} from "@/lib/types";
import { getServiceHref } from "@/lib/serviceRoutes";

function ServiceAreaCtaBlock({
  cta,
  renderProse,
  emphasize = false,
}: {
  cta: ServiceAreaCta;
  renderProse: (text: string) => ReactNode;
  emphasize?: boolean;
}) {
  return (
    <section
      className={`mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16 ${
        emphasize ? "text-center" : ""
      }`}
    >
      {cta.eyebrow ? (
        <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
          {cta.eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-display leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase ${
          emphasize
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl"
        }`}
      >
        {cta.heading}
      </h2>
      <p
        className={`mt-5 text-sm leading-relaxed text-muted sm:text-base ${
          emphasize ? "mx-auto max-w-xl" : "max-w-2xl"
        }`}
      >
        {renderProse(cta.text)}
      </p>
      <div
        className={`mt-8 flex flex-wrap gap-3 ${emphasize ? "justify-center" : ""}`}
      >
        <Button href={cta.primaryHref}>{cta.primaryLabel}</Button>
        {cta.secondaryLabel && cta.secondaryHref ? (
          <Button href={cta.secondaryHref} variant="outline">
            {cta.secondaryLabel}
          </Button>
        ) : null}
      </div>
    </section>
  );
}

function ServiceAreaMediaCopy({
  eyebrow,
  heading,
  paragraphs,
  image,
  imageAlt,
  renderProse,
  imageOnRight = false,
  largeHeading = false,
}: {
  eyebrow?: string;
  heading: string;
  paragraphs: readonly string[];
  image: string;
  imageAlt?: string;
  renderProse: (text: string) => ReactNode;
  imageOnRight?: boolean;
  largeHeading?: boolean;
}) {
  return (
    <section className="mt-20 grid items-center gap-10 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16 lg:grid-cols-2 lg:gap-16">
      <div
        className={`relative aspect-4/5 overflow-hidden bg-panel sm:aspect-5/4 ${
          imageOnRight ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className={imageOnRight ? "lg:order-1" : undefined}>
        {eyebrow ? (
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={`mt-3 font-display leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase ${
            largeHeading
              ? "text-4xl sm:text-5xl"
              : "text-3xl sm:text-4xl"
          }`}
        >
          {heading}
        </h2>
        <div className="mt-6 space-y-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-muted sm:text-base">
              {renderProse(paragraph)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceAreaDetailPage({
  service,
  area,
  content,
  otherAreas,
}: {
  service: Service;
  area: ServiceArea;
  content: ServiceAreaPageContent;
  otherAreas: ServiceArea[];
}) {
  const interlink: ServiceAreaInterlinkRenderer =
    createServiceAreaInterlinkRenderer(service);
  const { render: renderProse, inject } = interlink;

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

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          <div className="relative aspect-4/5 overflow-hidden bg-panel sm:aspect-square lg:aspect-auto lg:h-full lg:min-h-[32rem]">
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

          <div className="flex flex-col lg:h-full">
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              {content.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl leading-[0.92] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl lg:text-[2.65rem] xl:text-5xl">
              {content.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {renderProse(content.summary)}
            </p>
            {content.caseTitle ? (
              <p className="mt-5 font-serif text-lg text-gold italic">{content.caseTitle}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/#contact">{site.requestLabel}</Button>
              <Button href={site.phoneHref} variant="outline">
                {site.phoneDisplay}
              </Button>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-muted lg:mt-auto lg:pt-6">
              {content.servingNote}
            </p>
          </div>
        </div>

        <section className="mt-20 grid gap-12 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16 lg:grid-cols-3 lg:gap-10">
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              {serviceAreaPageUi.evidenceEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              {content.evidenceHeading}
            </h2>
            <ul className="mt-6 space-y-3">
              {content.evidence.map((item) => (
                <li
                  key={item}
                  className="border-l border-gold/30 pl-4 text-sm leading-relaxed text-muted"
                >
                  {renderProse(item)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              {serviceAreaPageUi.investigationEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              {content.investigationHeading}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {renderProse(content.investigation)}
            </p>
          </div>
          <div>
            <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
              {serviceAreaPageUi.solutionEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase">
              {content.solutionHeading}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {renderProse(content.solution)}
            </p>
          </div>
        </section>

        <ServiceAreaCtaBlock cta={content.ctaPrimary} renderProse={renderProse} />

        <div className="mt-20 space-y-20 border-t border-gold/20 pt-14 sm:mt-24 sm:space-y-24 sm:pt-16">
          {content.sections.map((section, index) => {
            const imageOnRight = index % 2 === 1;
            return (
              <section
                key={section.id}
                className={
                  section.image
                    ? "grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
                    : "max-w-3xl"
                }
              >
                {section.image ? (
                  <div
                    className={`relative aspect-4/5 overflow-hidden bg-panel sm:aspect-5/4 ${
                      imageOnRight ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={section.image}
                      alt={section.imageAlt ?? ""}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className={section.image && imageOnRight ? "lg:order-1" : undefined}>
                  {section.eyebrow ? (
                    <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
                      {section.eyebrow}
                    </p>
                  ) : null}
                  <h2 className="mt-3 font-display text-3xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-4xl">
                    {section.heading}
                  </h2>
                  <div className="mt-6 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-relaxed text-muted sm:text-base">
                        {renderProse(paragraph)}
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <ServiceAreaMediaCopy
          heading={content.callNow.heading}
          paragraphs={content.callNow.paragraphs}
          image={content.callNow.image}
          imageAlt={content.callNow.imageAlt}
          renderProse={renderProse}
          imageOnRight
          largeHeading
        />

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            {content.whyChooseUs.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            {content.whyChooseUs.title}
          </h2>
          {content.whyChooseUs.lede ? (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {renderProse(content.whyChooseUs.lede)}
            </p>
          ) : null}
          <ul className="mt-12 max-w-3xl space-y-0">
            {content.whyChooseUs.points.map((point) => (
              <li
                key={point.step}
                className="relative border-l border-gold/25 py-7 pl-8 sm:pl-10"
              >
                <span
                  aria-hidden
                  className="absolute top-9 left-0 size-2 -translate-x-1/2 rounded-full bg-gold"
                />
                <p className="font-mono text-[0.68rem] tracking-[0.22em] text-gold uppercase">
                  {point.step}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-none font-extrabold tracking-wide text-paper uppercase sm:text-3xl">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {renderProse(point.text)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <ServiceAreaMediaCopy
          heading={content.whyChooseUsSummary.heading}
          paragraphs={content.whyChooseUsSummary.paragraphs}
          image={content.whyChooseUsSummary.image}
          imageAlt={content.whyChooseUsSummary.imageAlt}
          renderProse={renderProse}
          largeHeading
        />

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            {content.faqs.eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            {content.faqs.title}
          </h2>
          {content.faqs.lede ? (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {renderProse(content.faqs.lede)}
            </p>
          ) : null}
          <ServiceAreaFaqList
            items={content.faqs.items.map((item) => ({
              ...item,
              answer: inject(item.answer),
            }))}
          />
        </section>

        <ServiceAreaCtaBlock
          cta={content.ctaSecondary}
          renderProse={renderProse}
          emphasize
        />

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              {content.ourServiceArea.eyebrow ? (
                <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
                  {content.ourServiceArea.eyebrow}
                </p>
              ) : null}
              <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
                {content.ourServiceArea.heading}
              </h2>
              <div className="mt-5 space-y-4">
                {content.ourServiceArea.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-muted sm:text-base"
                  >
                    {renderProse(paragraph)}
                  </p>
                ))}
              </div>
            </div>
            <div>
              <ServiceAreaFocusMap area={area} />
            </div>
          </div>
        </section>

        <section className="mt-20 border-t border-gold/20 pt-14 sm:mt-24 sm:pt-16">
          <p className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            {content.nearbyEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[0.9] font-extrabold tracking-[-0.02em] text-paper uppercase sm:text-5xl">
            {content.nearbyTitle}
          </h2>
          <div className="mt-10">
            <ServiceAreaGrid service={service} areas={otherAreas} />
          </div>
          <div className="mt-10">
            <Link
              href={getServiceHref(service)}
              className="font-mono text-[0.68rem] tracking-[0.2em] text-gold uppercase transition-colors hover:text-gold-highlight"
            >
              {content.backLabel}
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
