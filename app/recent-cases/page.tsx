import type { Metadata } from "next";
import { RecentCasesIndex } from "@/components/cases/RecentCasesIndex";
import { JsonLd } from "@/components/seo/JsonLd";
import { recentCasesPage } from "@/content/cases";
import { site } from "@/content/site";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Recent Cases",
  description: `${recentCasesPage.lede} Residential plumbing for ${site.serviceArea}.`,
  path: "/recent-cases",
  keywords: [
    "plumbing cases",
    "recent plumbing jobs",
    "Private I Plumbing cases",
    ...site.keywords,
  ],
});

export default function RecentCasesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Recent Cases", path: "/recent-cases" },
        ])}
      />
      <RecentCasesIndex />
    </>
  );
}
