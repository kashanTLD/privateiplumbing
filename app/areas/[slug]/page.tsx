import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceAreaDetailPage } from "@/components/services/ServiceAreaDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  buildServiceAreaMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import {
  getServiceAreaHref,
  getServiceAreaPageContent,
  getServiceAreas,
  getServiceAreaStaticParams,
  getServiceHref,
  resolveServiceAreaFromPathSlug,
} from "@/lib/serviceRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceAreaStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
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
