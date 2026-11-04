import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AreaHubPage } from "@/components/services/AreaHubPage";
import { ServiceAreaDetailPage } from "@/components/services/ServiceAreaDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  buildServiceAreaMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import { site } from "@/content/site";
import {
  getAreaHref,
  getAreaHubStaticParams,
  getServiceAreaHref,
  getServiceAreaPageContent,
  getServiceAreas,
  getServiceAreaStaticParams,
  getServiceHref,
  getServices,
  resolveAreaHubFromPathSlug,
  resolveServiceAreaFromPathSlug,
} from "@/lib/serviceRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...getServiceAreaStaticParams(), ...getAreaHubStaticParams()];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const areaHub = resolveAreaHubFromPathSlug(slug);

  if (areaHub) {
    return buildPageMetadata({
      title: `Plumbing in ${areaHub.name}, WA`,
      description: areaHub.summary,
      path: getAreaHref(areaHub),
      keywords: [
        `${areaHub.name} plumber`,
        `${areaHub.name} plumbing`,
        `plumbing in ${areaHub.name} WA`,
        site.name,
        ...site.keywords,
      ],
    });
  }

  const resolved = resolveServiceAreaFromPathSlug(slug);

  if (!resolved) {
    return { title: "Service area" };
  }

  const { service, area } = resolved;
  const content = getServiceAreaPageContent(service.slug, area.slug);

  if (!content) {
    return { title: "Service area" };
  }

  return buildServiceAreaMetadata(service, area, content);
}

export default async function AreaServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const areaHub = resolveAreaHubFromPathSlug(slug);

  if (areaHub) {
    return (
      <>
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Areas", path: "/#areas" },
            { name: `${areaHub.name} WA`, path: getAreaHref(areaHub) },
          ])}
        />
        <AreaHubPage area={areaHub} services={getServices()} />
      </>
    );
  }

  const resolved = resolveServiceAreaFromPathSlug(slug);

  if (!resolved) {
    notFound();
  }

  const { service, area } = resolved;
  const content = getServiceAreaPageContent(service.slug, area.slug);

  if (!content) {
    notFound();
  }

  const otherAreas = getServiceAreas().filter((entry) => entry.slug !== area.slug);
  const pagePath = getServiceAreaHref(service, area);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service, { area }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: getServiceHref(service) },
            {
              name: area.name,
              path: pagePath,
            },
          ]),
        ]}
      />
      <ServiceAreaDetailPage
        service={service}
        area={area}
        content={content}
        otherAreas={otherAreas}
      />
    </>
  );
}
