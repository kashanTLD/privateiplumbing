import { unstable_cache } from "next/cache";
import {
  blogPosts as staticBlogPosts,
  getBlogHref,
  getBlogCategories,
} from "@/content/blog";
import { getDefaultInlineImages } from "@/lib/blog/defaultInlineImages";
import {
  dedupeTitleSection,
  parseMarkdownToSections,
} from "@/lib/blog/parseMarkdown";
import { BLOG_CACHE_TAG } from "@/lib/blog/revalidate";
import {
  getManagedPostBySlug,
  listPublishedManagedPosts,
} from "@/lib/blog/store";
import type { ManagedBlogPost } from "@/lib/blog/types";
import type { BlogPost } from "@/lib/types";

export { getBlogHref, getBlogCategories };

const getCachedPublishedManagedPosts = unstable_cache(
  async () => listPublishedManagedPosts(),
  ["blog-published-managed"],
  { tags: [BLOG_CACHE_TAG], revalidate: 60 },
);

function toPublicPost(post: ManagedBlogPost): BlogPost {
  // Re-parse markdown on read so older posts pick up parser/layout improvements.
  const rawParsed = post.markdownSource
    ? parseMarkdownToSections(post.markdownSource)
    : {
        lede: post.lede,
        sections: [...post.sections],
        closing: post.closing,
      };

  const parsed = dedupeTitleSection(post.title, rawParsed);

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    lede: parsed.lede,
    inlineImages:
      post.inlineImages && post.inlineImages.length > 0
        ? post.inlineImages
        : getDefaultInlineImages(post.category),
    sections: parsed.sections,
    closing: parsed.closing,
    metaTitle: post.metaTitle,
    metaDescription: post.metaDescription,
  };
}

function mergePosts(
  staticPosts: readonly BlogPost[],
  managed: ManagedBlogPost[],
): BlogPost[] {
  const bySlug = new Map<string, BlogPost>();
  for (const post of staticPosts) {
    bySlug.set(post.slug, post);
  }
  for (const post of managed) {
    // Managed posts override static only if same slug (should not happen).
    bySlug.set(post.slug, toPublicPost(post));
  }
  return Array.from(bySlug.values());
}

/** All publicly visible blog posts (static + published managed). */
export async function getAllPublicBlogPosts(): Promise<BlogPost[]> {
  let managed: ManagedBlogPost[] = [];
  try {
    managed = await getCachedPublishedManagedPosts();
  } catch {
    managed = [];
  }
  return mergePosts(staticBlogPosts, managed);
}

export async function getPublicBlogPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  const staticPost = staticBlogPosts.find((post) => post.slug === slug);
  if (staticPost) return staticPost;

  try {
    const managed = await getManagedPostBySlug(slug);
    if (managed?.status === "published") {
      return toPublicPost(managed);
    }
  } catch {
    // Fall through
  }
  return undefined;
}

export async function getPublicBlogStaticParams(): Promise<{ slug: string }[]> {
  const posts = await getAllPublicBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function getPublicRelatedBlogPosts(
  slug: string,
  limit = 3,
): Promise<BlogPost[]> {
  const posts = await getAllPublicBlogPosts();
  const current = posts.find((post) => post.slug === slug);
  if (!current) return posts.slice(0, limit);

  const sameCategory = posts.filter(
    (post) => post.slug !== slug && post.category === current.category,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  const others = posts.filter(
    (post) =>
      post.slug !== slug &&
      !sameCategory.some((related) => related.slug === post.slug),
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPublicMetaTitle(post: BlogPost) {
  return post.metaTitle || post.title;
}

export function getPublicMetaDescription(post: BlogPost) {
  return post.metaDescription || post.excerpt;
}
