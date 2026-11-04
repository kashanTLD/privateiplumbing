import { revalidatePath, revalidateTag } from "next/cache";
import { getBlogHref } from "@/content/blog";

export const BLOG_CACHE_TAG = "blog";

export function revalidateBlog(slugs: string[] = []) {
  revalidateTag(BLOG_CACHE_TAG, "max");
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  for (const slug of slugs) {
    revalidatePath(getBlogHref(slug));
    revalidatePath(`/blog/${slug}`);
  }
}
