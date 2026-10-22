import type { MetadataRoute } from "next";
import { getBlogStaticParams } from "@/content/blog";
import { getRecentCaseStaticParams } from "@/content/cases";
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
    {
      url: absoluteUrl("/recent-cases"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/blog"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const recentCaseEntries: MetadataRoute.Sitemap = getRecentCaseStaticParams().map(
    ({ slug }) => ({
      url: absoluteUrl(`/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }),
  );

  const blogEntries: MetadataRoute.Sitemap = getBlogStaticParams().map(
    ({ slug }) => ({
      url: absoluteUrl(`/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }),
  );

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

  return [
    ...staticEntries,
    ...recentCaseEntries,
    ...blogEntries,
    ...serviceEntries,
    ...areaEntries,
  ];
}
