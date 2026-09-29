import type { Metadata } from "next";
import { ServicesIndexPage } from "@/components/services/ServicesIndexPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicesIndex } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getServices } from "@/lib/serviceRoutes";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description: `${servicesIndex.lede} Residential plumbing for ${site.serviceArea}.`,
  path: "/services",
  keywords: [
    "plumbing services",
    "residential plumbing services",
    "Seattle plumbing services",
    ...site.keywords,
  ],
});

export default function ServicesPage() {
  const services = getServices();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <ServicesIndexPage services={services} />
    </>
  );
}
