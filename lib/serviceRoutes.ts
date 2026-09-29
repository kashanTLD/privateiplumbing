import { areas } from "@/content/areas";
import { services } from "@/content/services";
import type { Service, ServiceArea } from "@/lib/types";

export function getServices(): Service[] {
  return services;
}

export function getServiceAreas(): ServiceArea[] {
  return [...areas.list];
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceAreaBySlug(slug: string): ServiceArea | undefined {
  return areas.list.find((area) => area.slug === slug);
}

export function getServiceHref(service: Pick<Service, "slug">): string {
  return `/services/${service.slug}`;
}

export function getServiceAreaHref(
  service: Pick<Service, "slug">,
  area: Pick<ServiceArea, "slug">,
): string {
  return `/services/${service.slug}/${area.slug}`;
}

export function getServiceStaticParams(): { service: string }[] {
  return services.map((service) => ({ service: service.slug }));
}

export function getServiceAreaStaticParams(): {
  service: string;
  area: string;
}[] {
  return services.flatMap((service) =>
    areas.list.map((area) => ({
      service: service.slug,
      area: area.slug,
    })),
  );
}
