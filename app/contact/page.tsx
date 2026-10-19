import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Container } from "@/components/layout/Container";
import { ServiceBreadcrumb } from "@/components/services/ServiceBreadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: `${contact.lede} Call ${site.phoneDisplay} or request service across ${site.serviceArea}.`,
  path: "/contact",
  keywords: [
    "contact Private I Plumbing",
    "request plumbing service",
    "plumber near me",
    ...site.keywords,
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <div className="pt-28 sm:pt-36">
        <Container>
          <ServiceBreadcrumb
            items={[{ href: "/", label: "Home" }, { label: "Contact" }]}
          />
        </Container>
        <Contact />
      </div>
    </>
  );
}
