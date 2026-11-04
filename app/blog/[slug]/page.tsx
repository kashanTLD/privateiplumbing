import { permanentRedirect } from "next/navigation";
import { getBlogHref, getBlogStaticParams } from "@/content/blog";
import { getPublicBlogPostBySlug } from "@/lib/blog/queries";

export const dynamicParams = true;
export const revalidate = 60;

export function generateStaticParams() {
  return getBlogStaticParams();
}

/** Legacy `/blog/{slug}` URLs redirect to the canonical root post URL. */
export default async function BlogSlugRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);

  if (!post) {
    permanentRedirect("/blog");
  }

  permanentRedirect(getBlogHref(post.slug));
}
