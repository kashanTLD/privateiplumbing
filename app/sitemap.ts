import type { MetadataRoute } from "next";
import {
  getServiceAreaHref,
  getServiceAreas,
  getServiceHref,
  getServices,
} from "@/lib/serviceRoutes";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const services = getServices();
  const areas = getServiceAreas();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl("/images/brand-logo.png")],
    },
    {
      url: absoluteUrl("/services"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/testimonials"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: absoluteUrl(getServiceHref(service)),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [absoluteUrl(service.image)],
  }));

  const areaEntries: MetadataRoute.Sitemap = services.flatMap((service) =>
    areas.map((area) => ({
      url: absoluteUrl(getServiceAreaHref(service, area)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  return [...staticEntries, ...serviceEntries, ...areaEntries];
}
