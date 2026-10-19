import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { TestimonialsIndex } from "@/components/testimonials/TestimonialsIndex";
import { testimonials } from "@/content/testimonials";
import { site } from "@/content/site";
import { breadcrumbJsonLd, buildPageMetadata, testimonialsJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Testimonials",
  description: `Google reviews of ${site.name}. ${testimonials.lede} ${testimonials.fileNote}`,
  path: "/testimonials",
  keywords: [
    "Private I Plumbing reviews",
    "plumbing testimonials",
    "Seattle plumber reviews",
    ...site.keywords,
  ],
});

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Testimonials", path: "/testimonials" },
          ]),
          testimonialsJsonLd(testimonials.statements),
        ]}
      />
      <TestimonialsIndex />
    </>
  );
}
