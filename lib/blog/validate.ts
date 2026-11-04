import { blogCategories } from "@/content/blog";
import { parseMarkdownToSections } from "@/lib/blog/parseMarkdown";
import {
  calendarDateInTimeZone,
  getDefaultTimezone,
} from "@/lib/blog/timezone";
import type { BlogPostInput, BlogPostStatus } from "@/lib/blog/types";

const STATUSES: BlogPostStatus[] = [
  "draft",
  "scheduled",
  "published",
  "failed",
];

export function validateBlogPostInput(
  body: Record<string, unknown>,
): BlogPostInput {
  const title = String(body.title ?? "").trim();
  const slug = String(body.slug ?? "")
    .trim()
    .toLowerCase();
  const excerpt = String(body.excerpt ?? "").trim();
  const category = String(body.category ?? "").trim();
  const image = String(body.image ?? "").trim();
  const imageAlt = String(body.imageAlt ?? "").trim();
  const markdownSource = String(body.markdownSource ?? "");
  const author = body.author ? String(body.author).trim() : undefined;
  const lede = body.lede ? String(body.lede).trim() : undefined;
  const metaTitle = body.metaTitle
    ? String(body.metaTitle).trim()
    : undefined;
  const metaDescription = body.metaDescription
    ? String(body.metaDescription).trim()
    : undefined;
  const timezone = body.timezone
    ? String(body.timezone).trim()
    : undefined;
  const scheduledAt = body.scheduledAt
    ? String(body.scheduledAt).trim()
    : undefined;
  const status = body.status
    ? (String(body.status) as BlogPostStatus)
    : undefined;
  const date = body.date ? String(body.date).trim() : undefined;

  if (!title) throw new Error("Title is required");
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Valid URL slug is required");
  }
  if (!excerpt) throw new Error("Excerpt / meta description is required");
  if (!category) throw new Error("Category is required");
  if (!(blogCategories as readonly string[]).includes(category)) {
    throw new Error("Invalid category");
  }
  if (!image) throw new Error("Featured image is required");
  if (!imageAlt) throw new Error("Featured image alt text is required");
  const isLocalImage =
    image.startsWith("/images/") || image.startsWith("/api/blog/media?");
  const isRemoteImage = /^https:\/\//i.test(image);
  if (!isLocalImage && !isRemoteImage) {
    throw new Error(
      "Featured image must be an uploaded file or a direct https:// image URL",
    );
  }
  if (
    isRemoteImage &&
    /(google\.|bing\.|brave\.|yahoo\.|duckduckgo\.|pinterest\.|search\?)/i.test(
      image,
    )
  ) {
    throw new Error(
      "Use Upload featured image instead of a search-page link. Search URLs are not real image files.",
    );
  }
  if (!markdownSource.trim()) throw new Error("Blog content is required");

  const parsed = parseMarkdownToSections(markdownSource);
  if (parsed.sections.length === 0) {
    throw new Error(
      "Content needs at least one ## section heading with body text",
    );
  }

  if (status && !STATUSES.includes(status)) {
    throw new Error("Invalid status");
  }

  if (status === "scheduled") {
    if (!scheduledAt || Number.isNaN(Date.parse(scheduledAt))) {
      throw new Error("Scheduled posts require a valid publication datetime");
    }
    const zone = timezone || getDefaultTimezone();
    const scheduledDate = calendarDateInTimeZone(scheduledAt, zone);
    const today = calendarDateInTimeZone(new Date(), zone);
    if (scheduledDate < today) {
      throw new Error("Publication date must be today or a future date");
    }
  }

  return {
    title,
    slug,
    excerpt,
    author,
    category,
    image,
    imageAlt,
    lede,
    markdownSource,
    metaTitle,
    metaDescription,
    timezone,
    scheduledAt,
    status,
    date,
  };
}
