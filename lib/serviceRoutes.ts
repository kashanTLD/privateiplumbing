import { areas } from "@/content/areas";
import { services } from "@/content/services";
import { getServiceAreaPageContent } from "@/content/service-area-pages";
import { site } from "@/content/site";
import type { Service, ServiceArea } from "@/lib/types";

export { getServiceAreaPageContent };

/** State suffix for area URLs (e.g. `wa` from `site.location.addressRegion`). */
export function getServiceAreaStateSlug(): string {
  return site.location.addressRegion.toLowerCase();
}

/**
 * Public slug: `{service}-service-in-{area}-{state}`
 * e.g. `water-heaters-service-in-seattle-wa`
 */
export function getServiceAreaSlug(
  service: Pick<Service, "slug">,
  area: Pick<ServiceArea, "slug">,
  stateSlug: string = getServiceAreaStateSlug(),
): string {
  return `${service.slug}-service-in-${area.slug}-${stateSlug}`;
}

export function parseServiceAreaSlug(slug: string): {
  serviceSlug: string;
  areaSlug: string;
  stateSlug: string;
} | null {
  const marker = "-service-in-";
  const markerIndex = slug.indexOf(marker);
  if (markerIndex <= 0) return null;

  const serviceSlug = slug.slice(0, markerIndex);
  const rest = slug.slice(markerIndex + marker.length);
  const lastDash = rest.lastIndexOf("-");
  if (lastDash <= 0 || lastDash === rest.length - 1) return null;

  const areaSlug = rest.slice(0, lastDash);
  const stateSlug = rest.slice(lastDash + 1);
  if (!serviceSlug || !areaSlug || !stateSlug) return null;

  return { serviceSlug, areaSlug, stateSlug };
}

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
  return `/areas/${getServiceAreaSlug(service, area)}`;
}

/** City jurisdiction page, e.g. `/areas/arlington-wa`. */
export function getAreaHref(area: Pick<ServiceArea, "slug">): string {
  return `/areas/${area.slug}-${getServiceAreaStateSlug()}`;
}

export function resolveAreaHubFromPathSlug(slug: string): ServiceArea | null {
  if (slug.includes("-service-in-")) return null;

  const suffix = `-${getServiceAreaStateSlug()}`;
  if (!slug.endsWith(suffix)) return null;

  const areaSlug = slug.slice(0, -suffix.length);
  if (!areaSlug) return null;

  return getServiceAreaBySlug(areaSlug) ?? null;
}

export function resolveServiceAreaFromPathSlug(slug: string): {
  service: Service;
  area: ServiceArea;
} | null {
  const parsed = parseServiceAreaSlug(slug);
  if (!parsed) return null;
  if (parsed.stateSlug !== getServiceAreaStateSlug()) return null;

  const service = getServiceBySlug(parsed.serviceSlug);
  const area = getServiceAreaBySlug(parsed.areaSlug);
  if (!service || !area) return null;

  return { service, area };
}

export function getServiceStaticParams(): { service: string }[] {
  return services.map((service) => ({ service: service.slug }));
}

export function getServiceAreaStaticParams(): { slug: string }[] {
  return services.flatMap((service) =>
    areas.list.map((area) => ({
      slug: getServiceAreaSlug(service, area),
    })),
  );
}

export function getAreaHubStaticParams(): { slug: string }[] {
  return areas.list.map((area) => ({
    slug: `${area.slug}-${getServiceAreaStateSlug()}`,
  }));
}
