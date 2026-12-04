import type { NextConfig } from "next";
import { areas } from "./content/areas";
import { services } from "./content/services";
import { site } from "./content/site";

const stateSlug = site.location.addressRegion.toLowerCase();

const legacyCaseSlugs: Record<string, string> = {
  "drain-cleaning-redmond":
    "drain-cleaning-solutions-for-redmond-wa-homeowners",
  "emergency-plumbing-bothell":
    "what-to-do-when-you-need-emergency-plumbing-in-bothell-wa",
  "fixture-repairs-kirkland":
    "choosing-plumbing-fixture-repairs-and-replacements-in-kirkland-wa",
  "remodel-plumbing-everett":
    "what-to-expect-from-remodel-plumbing-in-everett-wa",
  "water-heater-replacement-bellevue":
    "key-steps-in-water-heater-replacement-for-bellevue-wa-homes",
  "water-heater-repair-seattle":
    "how-water-heater-repair-works-for-seattle-wa-homeowners",
  "residential-plumbing-bothell":
    "understanding-residential-plumbing-services-in-bothell-wa",
};

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    const serviceAreaRedirects = services.flatMap((service) =>
      areas.list.map((area) => ({
        source: `/services/${service.slug}/${area.slug}`,
        destination: `/areas/${service.slug}-service-in-${area.slug}-${stateSlug}`,
        permanent: true,
      })),
    );

    const caseRedirects = Object.entries(legacyCaseSlugs).flatMap(
      ([legacy, next]) => [
        {
          source: `/${legacy}`,
          destination: `/${next}`,
          permanent: true,
        },
        {
          source: `/recent-cases/${legacy}`,
          destination: `/${next}`,
          permanent: true,
        },
      ],
    );

    return [...serviceAreaRedirects, ...caseRedirects];
  },
};

export default nextConfig;
