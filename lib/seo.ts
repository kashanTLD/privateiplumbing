import type { Metadata } from "next";
import { getBlogHref } from "@/content/blog";
import { site } from "@/content/site";
import type {
  BlogPost,
  Service,
  ServiceArea,
  ServiceAreaPageContent,
  Testimonial,
} from "@/lib/types";
import { getServiceAreaHref, getServiceHref } from "@/lib/serviceRoutes";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) return `https://${vercelProduction.replace(/\/$/, "")}`;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/\/$/, "")}`;

  return site.url.replace(/\/$/, "");
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title?: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: readonly string[];
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path = "/",
  image = site.logo,
  keywords,
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image.startsWith("http") ? image : absoluteUrl(image);
  const fullTitle = title
    ? `${title} · ${site.name}`
    : `${site.name} · ${site.slogan}`;

  return {
    title: title ?? { absolute: fullTitle },
    description,
    keywords: keywords ? [...keywords] : [...site.keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          alt: `${site.name} logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function buildServiceMetadata(service: Service): Metadata {
  return buildPageMetadata({
    title: service.metaTitle ?? service.name,
    description:
      service.metaDescription ??
      `${service.summary} Serving ${site.serviceArea}.`,
    path: getServiceHref(service),
    image: service.image,
    keywords: [
      service.name,
      `${service.name} Seattle`,
      `${service.name} plumber`,
      site.name,
      ...site.keywords,
    ],
  });
}

export function buildServiceAreaMetadata(
  service: Service,
  area: ServiceArea,
  content: ServiceAreaPageContent,
): Metadata {
  return buildPageMetadata({
    title: content.metaTitle,
    description: content.metaDescription,
    path: getServiceAreaHref(service, area),
    image: service.image,
    keywords: [
      `${service.name} ${area.name}`,
      `${area.name} plumber`,
      service.name,
      area.name,
      site.name,
    ],
  });
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Plumber", "LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${absoluteUrl()}/#business`,
    name: site.name,
    description: site.description,
    slogan: site.slogan,
    url: absoluteUrl(),
    telephone: site.phoneE164,
    image: absoluteUrl(site.logo),
    logo: absoluteUrl(site.logo),
    priceRange: "$$",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: site.location.lat,
        longitude: site.location.lng,
      },
      name: site.serviceArea,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.addressLocality,
      addressRegion: site.location.addressRegion,
      postalCode: site.location.postalCode,
      addressCountry: site.location.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.location.lat,
      longitude: site.location.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "19:00",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl()}/#website`,
    name: site.name,
    url: absoluteUrl(),
    description: site.description,
    publisher: {
      "@id": `${absoluteUrl()}/#business`,
    },
    inLanguage: "en-US",
  };
}

export function serviceJsonLd(
  service: Service,
  options?: { area?: ServiceArea },
) {
  const area = options?.area;
  const path = area ? getServiceAreaHref(service, area) : getServiceHref(service);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area ? `${service.name} in ${area.name}` : service.name,
    description: area
      ? `${service.summary} ${area.summary}`
      : service.summary,
    image: absoluteUrl(service.image),
    url: absoluteUrl(path),
    provider: {
      "@id": `${absoluteUrl()}/#business`,
    },
    areaServed: area?.name ?? site.serviceArea,
    serviceType: "Residential plumbing",
  };
}

export function testimonialsJsonLd(items: readonly Testimonial[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} testimonials`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Review",
        author: { "@type": "Person", name: item.name },
        reviewBody: item.quote,
        ...(item.rating
          ? {
              reviewRating: {
                "@type": "Rating",
                ratingValue: item.rating,
                bestRating: 5,
              },
            }
          : {}),
        ...(item.href ? { url: item.href } : {}),
        itemReviewed: {
          "@id": `${absoluteUrl()}/#business`,
        },
      },
    })),
  };
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

const SCHEMA_MONTHS: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

/** Keep the calendar day in "Month D, YYYY" instead of shifting it through UTC. */
function toSchemaDate(display: string): string {
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/.exec(display.trim());
  const month = match ? SCHEMA_MONTHS[match[1]] : undefined;
  if (!match || !month) return display;
  return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
}

export function blogPostingJsonLd(post: BlogPost) {
  const path = getBlogHref(post.slug);
  const datePublished = toSchemaDate(post.date);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    datePublished,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    image: [absoluteUrl(post.image)],
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(site.logo),
      },
    },
    articleSection: post.category,
  };
}
