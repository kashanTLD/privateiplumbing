import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseArticlePage } from "@/components/cases/CaseArticlePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getRecentCaseBySlug,
  getRecentCaseStaticParams,
} from "@/content/cases";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamicParams = true;

export function generateStaticParams() {
  return getRecentCaseStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getRecentCaseBySlug(slug);

  if (!item?.sections?.length) {
    return { title: "Recent Case" };
  }

  return buildPageMetadata({
    title: item.title,
    description: item.lede ?? item.summary,
    path: `/${item.slug}`,
  });
}

export default async function RecentCaseArticleRoute({
  params,
}: PageProps<"/[slug]">) {
  const { slug } = await params;
  const item = getRecentCaseBySlug(slug);

  if (!item?.sections?.length) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Recent Cases", path: "/recent-cases" },
          { name: item.title, path: `/${item.slug}` },
        ])}
      />
      <CaseArticlePage item={item} />
    </>
  );
}
