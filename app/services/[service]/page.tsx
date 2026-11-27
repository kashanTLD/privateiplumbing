import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  breadcrumbJsonLd,
  buildServiceMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import {
  getMainWaterLineRelatedCards,
  getWaterHeaterServiceCards,
  getWholeHouseRepipingOrReplacementRelatedCards,
  isWaterHeaterFamilyService,
} from "@/content/services";
import {
  getServiceAreas,
  getServiceBySlug,
  getServices,
  getServiceStaticParams,
} from "@/lib/serviceRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return getServiceStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[service]">): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) {
    return { title: "Service" };
  }

  return buildServiceMetadata(service);
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[service]">) {
  const { service: serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  if (!service) {
    notFound();
  }

  const areas = getServiceAreas();
  const relatedCards = isWaterHeaterFamilyService(service.slug)
    ? getWaterHeaterServiceCards()
    : service.slug === "main-water-line-replacement-or-repair"
      ? getMainWaterLineRelatedCards()
      : service.slug === "whole-house-repiping-or-replacement"
        ? getWholeHouseRepipingOrReplacementRelatedCards()
        : undefined;
  const relatedEyebrow =
    service.slug === "main-water-line-replacement-or-repair"
      ? "Water line services"
      : service.slug === "whole-house-repiping-or-replacement"
        ? "Repiping services"
        : "Water heater services";
  const siblings = relatedCards
    ? []
    : getServices().filter((entry) => entry.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd(service),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <ServiceDetailPage
        service={service}
        areas={areas}
        siblings={siblings}
        relatedCards={relatedCards}
        relatedEyebrow={relatedEyebrow}
      />
    </>
  );
}
