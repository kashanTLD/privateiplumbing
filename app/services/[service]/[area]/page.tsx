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
  getServiceAreaBySlug,
  getServiceAreas,
  getServiceAreaStaticParams,
  getServiceBySlug,
} from "@/lib/serviceRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceAreaStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[service]/[area]">): Promise<Metadata> {
  const { service: serviceSlug, area: areaSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  const area = getServiceAreaBySlug(areaSlug);

  if (!service || !area) {
    return { title: "Service area" };
  }

  return buildServiceAreaMetadata(service, area);
}

export default async function ServiceAreaPage({
  params,
}: PageProps<"/services/[service]/[area]">) {
  const { service: serviceSlug, area: areaSlug } = await params;
  const service = getServiceBySlug(serviceSlug);
  const area = getServiceAreaBySlug(areaSlug);

  if (!service || !area) {
    notFound();
  }

  const otherAreas = getServiceAreas().filter((entry) => entry.slug !== area.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service, { area }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
            {
              name: area.name,
              path: `/services/${service.slug}/${area.slug}`,
            },
          ]),
        ]}
      />
      <ServiceAreaDetailPage service={service} area={area} otherAreas={otherAreas} />
    </>
  );
}
