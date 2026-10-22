import { permanentRedirect } from "next/navigation";
import {
  getBlogHref,
  getBlogPostBySlug,
  getBlogStaticParams,
} from "@/content/blog";

export const dynamicParams = true;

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
  const post = getBlogPostBySlug(slug);

  if (!post) {
    permanentRedirect("/blog");
  }

  permanentRedirect(getBlogHref(post.slug));
}
