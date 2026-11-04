import type { BlogPost } from "@/lib/types";

export type BlogPostStatus = "draft" | "scheduled" | "published" | "failed";

export type BlogHistoryEntry = {
  at: string;
  action: string;
  detail?: string;
};

export type ManagedBlogPost = BlogPost & {
  id: string;
  status: BlogPostStatus;
  /** ISO UTC datetime when the post should publish. */
  scheduledAt?: string;
  timezone: string;
  metaTitle?: string;
  metaDescription?: string;
  /** Original markdown for re-editing in the dashboard. */
  markdownSource: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
  lastError?: string;
  history: BlogHistoryEntry[];
};

export type BlogIndexEntry = {
  id: string;
  slug: string;
  title: string;
  status: BlogPostStatus;
  scheduledAt?: string;
  timezone: string;
  category: string;
  updatedAt: string;
  publishedAt?: string;
  lastError?: string;
};

export type BlogIndexFile = {
  version: number;
  posts: BlogIndexEntry[];
};

export type BlogPostInput = {
  title: string;
  slug: string;
  excerpt: string;
  author?: string;
  category: string;
  image: string;
  imageAlt: string;
  lede?: string;
  markdownSource: string;
  metaTitle?: string;
  metaDescription?: string;
  timezone?: string;
  scheduledAt?: string;
  status?: BlogPostStatus;
  date?: string;
};
