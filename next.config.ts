import type { NextConfig } from "next";
import { areas } from "./content/areas";
import { services } from "./content/services";
import { site } from "./content/site";

const stateSlug = site.location.addressRegion.toLowerCase();

const nextConfig: NextConfig = {
  async redirects() {
    return services.flatMap((service) =>
      areas.list.map((area) => ({
        source: `/services/${service.slug}/${area.slug}`,
        destination: `/areas/${service.slug}-service-in-${area.slug}-${stateSlug}`,
        permanent: true,
      })),
    );
  },
};

export default nextConfig;
