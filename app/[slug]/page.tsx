import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticlePage } from "@/components/blog/BlogArticlePage";
import { CaseArticlePage } from "@/components/cases/CaseArticlePage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getBlogHref,
  getBlogPostBySlug,
  getBlogStaticParams,
} from "@/content/blog";
import {
  getRecentCaseBySlug,
  getRecentCaseStaticParams,
} from "@/content/cases";
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";

export const dynamicParams = true;

export function generateStaticParams() {
  const caseParams = getRecentCaseStaticParams();
  const blogParams = getBlogStaticParams();
  const seen = new Set<string>();

  return [...caseParams, ...blogParams].filter(({ slug }) => {
    if (seen.has(slug)) return false;
    seen.add(slug);
    return true;
  });
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = getBlogPostBySlug(slug);

  if (blogPost) {
    return buildPageMetadata({
      title: blogPost.title,
      description: blogPost.excerpt,
      path: getBlogHref(blogPost.slug),
      image: blogPost.image,
      keywords: [
        blogPost.category,
        blogPost.title,
        "Private I Plumbing blog",
        "residential plumbing",
      ],
    });
  }

  const item = getRecentCaseBySlug(slug);

  if (!item?.sections?.length) {
    return { title: "Page" };
  }

  return buildPageMetadata({
    title: item.title,
    description: item.lede ?? item.summary,
    path: `/${item.slug}`,
  });
}

export default async function RootSlugPage({
  params,
}: PageProps<"/[slug]">) {
  const { slug } = await params;
  const blogPost = getBlogPostBySlug(slug);

  if (blogPost) {
    const path = getBlogHref(blogPost.slug);

    return (
      <>
        <JsonLd
          data={[
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: blogPost.title, path },
            ]),
            blogPostingJsonLd(blogPost),
          ]}
        />
        <BlogArticlePage post={blogPost} />
      </>
    );
  }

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
