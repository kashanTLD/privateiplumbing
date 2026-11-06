import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPage } from "@/content/blog";
import { site } from "@/content/site";
import { enqueuePublishDueJobs } from "@/lib/blog/publishDue";
import { getAllPublicBlogPosts } from "@/lib/blog/queries";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description: `${blogPage.lede} Residential plumbing insights for ${site.serviceArea}.`,
  path: "/blog",
  keywords: [
    "plumbing blog",
    "water heater tips",
    "drain maintenance",
    "Private I Plumbing blog",
    ...site.keywords,
  ],
});

export default async function BlogPage() {
  enqueuePublishDueJobs();
  const posts = await getAllPublicBlogPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <BlogIndex posts={posts} />
    </>
  );
}
