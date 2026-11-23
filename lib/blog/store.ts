import {
  BlobNotFoundError,
  BlobPreconditionFailedError,
  BlobStoreSuspendedError,
  del,
  get,
  put,
} from "@vercel/blob";
import { blogPosts as staticBlogPosts } from "@/content/blog";
import { parseMarkdownToSections } from "@/lib/blog/parseMarkdown";
import {
  formatDisplayDate,
  getDefaultTimezone,
  isScheduledDue,
} from "@/lib/blog/timezone";
import type {
  BlogHistoryEntry,
  BlogIndexEntry,
  BlogIndexFile,
  BlogPostInput,
  BlogPostStatus,
  ManagedBlogPost,
} from "@/lib/blog/types";

const INDEX_PATH = "blog/index.json";
const POST_PATH = (id: string) => `blog/posts/${id}.json`;
const MAX_RETRIES = 5;

function emptyIndex(): BlogIndexFile {
  return { version: 1, posts: [] };
}

function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function blobUnavailableMessage(error: unknown): string {
  if (error instanceof BlobStoreSuspendedError) {
    return "Vercel Blob store is suspended (plan limits exceeded). Managed blog posts are preserved in storage but temporarily inaccessible.";
  }
  return error instanceof Error ? error.message : "Blob read failed";
}

/**
 * Read the catalog index.
 * - Missing index → empty list (first-time setup only).
 * - Suspended / network / corrupt → throw (never pretend the catalog is empty).
 */
async function readIndex(options?: {
  fresh?: boolean;
}): Promise<{
  data: BlogIndexFile;
  etag: string | null;
}> {
  if (!isBlobConfigured()) {
    return { data: emptyIndex(), etag: null };
  }

  try {
    const result = await get(INDEX_PATH, {
      access: "private",
      // Cache hits do not burn Hobby Simple Operations; mutations pass fresh.
      useCache: options?.fresh === true ? false : true,
    });
    if (!result?.stream) {
      // get() returns null when the pathname does not exist yet.
      return { data: emptyIndex(), etag: null };
    }
    const text = await new Response(result.stream).text();
    let data: BlogIndexFile;
    try {
      data = JSON.parse(text) as BlogIndexFile;
    } catch {
      throw new Error("blog/index.json is corrupt (invalid JSON)");
    }
    if (!data.posts || !Array.isArray(data.posts)) {
      throw new Error("blog/index.json is corrupt (missing posts array)");
    }
    return { data, etag: result.blob.etag };
  } catch (error) {
    if (error instanceof BlobNotFoundError) {
      return { data: emptyIndex(), etag: null };
    }
    throw error instanceof Error
      ? error
      : new Error(blobUnavailableMessage(error));
  }
}

async function writeIndex(
  data: BlogIndexFile,
  etag: string | null,
): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }

  // Never create a brand-new index blob that is empty — that overwrites a
  // temporarily unreadable catalog if etag was lost. First create always
  // adds at least one post before writeIndex runs.
  if (!etag && data.posts.length === 0) {
    throw new Error("Refusing to write empty blog index without an etag");
  }

  const body = JSON.stringify(data, null, 2);
  await put(INDEX_PATH, body, {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    ...(etag ? { ifMatch: etag } : {}),
  });
}

async function withIndexMutation<T>(
  mutator: (index: BlogIndexFile) => T | Promise<T>,
): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt += 1) {
    const { data, etag } = await readIndex({ fresh: true });
    try {
      const before = JSON.stringify(data);
      const result = await mutator(data);
      // Skip no-op writes (e.g. publishDue early return) — avoids clobbering
      // the live index and burns fewer Advanced Operations.
      if (JSON.stringify(data) !== before) {
        await writeIndex(data, etag);
      }
      return result;
    } catch (error) {
      lastError = error;
      if (error instanceof BlobPreconditionFailedError) continue;
      throw error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("Failed to update blog index after retries");
}

async function readPost(
  id: string,
  options?: { fresh?: boolean },
): Promise<ManagedBlogPost | null> {
  if (!isBlobConfigured()) return null;
  try {
    const result = await get(POST_PATH(id), {
      access: "private",
      useCache: options?.fresh === true ? false : true,
    });
    if (!result?.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as ManagedBlogPost;
  } catch (error) {
    if (error instanceof BlobNotFoundError) return null;
    // Suspended / rate-limited / network — do not pretend the post is missing.
    throw error;
  }
}

async function writePost(post: ManagedBlogPost): Promise<void> {
  if (!isBlobConfigured()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }
  await put(POST_PATH(post.id), JSON.stringify(post, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

function pushHistory(
  post: ManagedBlogPost,
  action: string,
  detail?: string,
): void {
  const entry: BlogHistoryEntry = {
    at: new Date().toISOString(),
    action,
    detail,
  };
  post.history = [entry, ...post.history].slice(0, 50);
}

function toIndexEntry(post: ManagedBlogPost): BlogIndexEntry {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    status: post.status,
    scheduledAt: post.scheduledAt,
    timezone: post.timezone,
    category: post.category,
    updatedAt: post.updatedAt,
    publishedAt: post.publishedAt,
    lastError: post.lastError,
  };
}

function buildManagedPost(
  id: string,
  input: BlogPostInput,
  existing?: ManagedBlogPost,
): ManagedBlogPost {
  const parsed = parseMarkdownToSections(input.markdownSource);
  const timezone = input.timezone || existing?.timezone || getDefaultTimezone();
  const now = new Date().toISOString();
  const status: BlogPostStatus =
    input.status ?? existing?.status ?? "draft";

  const dateSource =
    input.date ||
    (status === "published"
      ? formatDisplayDate(input.scheduledAt || now, timezone)
      : existing?.date) ||
    formatDisplayDate(now, timezone);

  const post: ManagedBlogPost = {
    id,
    slug: input.slug.trim(),
    title: input.title.trim(),
    excerpt: input.excerpt.trim(),
    date: dateSource,
    author: (input.author || existing?.author || "Private I Plumbing").trim(),
    category: input.category.trim(),
    image: input.image.trim(),
    imageAlt: input.imageAlt.trim(),
    lede: input.lede?.trim() || parsed.lede,
    sections: parsed.sections,
    closing: parsed.closing,
    inlineImages: existing?.inlineImages,
    status,
    scheduledAt: input.scheduledAt ?? existing?.scheduledAt,
    timezone,
    metaTitle: input.metaTitle?.trim() || undefined,
    metaDescription: input.metaDescription?.trim() || undefined,
    markdownSource: input.markdownSource,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    publishedAt: existing?.publishedAt,
    lastError: existing?.lastError,
    history: existing?.history ?? [],
  };

  if (status === "published" && !post.publishedAt) {
    post.publishedAt = now;
  }

  return post;
}

export function slugTakenByStatic(slug: string): boolean {
  return staticBlogPosts.some((post) => post.slug === slug);
}

export async function listManagedIndex(): Promise<BlogIndexEntry[]> {
  const { data } = await readIndex();
  return [...data.posts].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

export async function getManagedPost(
  id: string,
): Promise<ManagedBlogPost | null> {
  return readPost(id, { fresh: true });
}

export async function getManagedPostBySlug(
  slug: string,
): Promise<ManagedBlogPost | null> {
  const { data } = await readIndex();
  const entry = data.posts.find((post) => post.slug === slug);
  if (!entry) return null;
  return readPost(entry.id);
}

export function isBlobStoreSuspended(error: unknown): boolean {
  return error instanceof BlobStoreSuspendedError;
}

export async function createManagedPost(
  input: BlogPostInput,
): Promise<ManagedBlogPost> {
  if (slugTakenByStatic(input.slug)) {
    throw new Error(`Slug "${input.slug}" is reserved by an existing post`);
  }

  const id = crypto.randomUUID();
  const post = buildManagedPost(id, input);
  pushHistory(post, "created", `status=${post.status}`);

  await withIndexMutation((index) => {
    if (index.posts.some((entry) => entry.slug === post.slug)) {
      throw new Error(`Slug "${post.slug}" is already in use`);
    }
    index.posts.unshift(toIndexEntry(post));
  });

  await writePost(post);
  return maybePublishIfDue(post);
}

export async function updateManagedPost(
  id: string,
  input: BlogPostInput,
): Promise<ManagedBlogPost> {
  const existing = await readPost(id, { fresh: true });
  if (!existing) throw new Error("Post not found");

  if (slugTakenByStatic(input.slug) && input.slug !== existing.slug) {
    throw new Error(`Slug "${input.slug}" is reserved by an existing post`);
  }

  const post = buildManagedPost(id, input, existing);
  pushHistory(post, "updated", `status=${post.status}`);

  await withIndexMutation((index) => {
    const conflict = index.posts.find(
      (entry) => entry.slug === post.slug && entry.id !== id,
    );
    if (conflict) {
      throw new Error(`Slug "${post.slug}" is already in use`);
    }
    const idx = index.posts.findIndex((entry) => entry.id === id);
    if (idx === -1) throw new Error("Post not found in index");
    index.posts[idx] = toIndexEntry(post);
  });

  await writePost(post);
  return maybePublishIfDue(post);
}

/** If a scheduled post's time has already passed, publish it immediately. */
async function maybePublishIfDue(
  post: ManagedBlogPost,
): Promise<ManagedBlogPost> {
  if (
    post.status === "scheduled" &&
    post.scheduledAt &&
    isScheduledDue(post.scheduledAt)
  ) {
    return setManagedPostStatus(post.id, "published", {
      scheduledAt: post.scheduledAt,
      error: null,
      action: "auto-publish-due",
    });
  }
  return post;
}

export async function setManagedPostStatus(
  id: string,
  status: BlogPostStatus,
  options?: {
    scheduledAt?: string | null;
    timezone?: string;
    error?: string | null;
    action?: string;
  },
): Promise<ManagedBlogPost> {
  const existing = await readPost(id, { fresh: true });
  if (!existing) throw new Error("Post not found");

  const now = new Date().toISOString();
  const post: ManagedBlogPost = {
    ...existing,
    status,
    updatedAt: now,
    timezone: options?.timezone || existing.timezone,
    scheduledAt:
      options?.scheduledAt === null
        ? undefined
        : (options?.scheduledAt ?? existing.scheduledAt),
    lastError:
      options?.error === null
        ? undefined
        : (options?.error ?? existing.lastError),
  };

  if (status === "published") {
    post.publishedAt = post.publishedAt ?? now;
    post.date = formatDisplayDate(
      post.publishedAt,
      post.timezone || getDefaultTimezone(),
    );
    post.lastError = undefined;
  }

  pushHistory(
    post,
    options?.action ?? `status:${status}`,
    options?.error ?? undefined,
  );

  await withIndexMutation((index) => {
    const idx = index.posts.findIndex((entry) => entry.id === id);
    if (idx === -1) throw new Error("Post not found in index");
    index.posts[idx] = toIndexEntry(post);
  });

  await writePost(post);
  return post;
}

export async function deleteManagedPost(id: string): Promise<void> {
  await withIndexMutation((index) => {
    index.posts = index.posts.filter((entry) => entry.id !== id);
  });

  if (!isBlobConfigured()) return;
  try {
    await del(POST_PATH(id));
  } catch {
    // Post blob may already be missing.
  }
}

export async function publishDueScheduledPosts(): Promise<{
  published: string[];
  failed: { id: string; error: string }[];
}> {
  const published: string[] = [];
  const failed: { id: string; error: string }[] = [];
  const now = new Date();
  // Fresh read — must not publish from a stale CDN-cached index.
  const { data } = await readIndex({ fresh: true });
  const due = data.posts.filter(
    (entry) =>
      entry.status === "scheduled" &&
      entry.scheduledAt &&
      isScheduledDue(entry.scheduledAt, now),
  );

  for (const entry of due) {
    try {
      const post = await readPost(entry.id, { fresh: true });
      if (!post || post.status !== "scheduled") continue;
      if (!post.scheduledAt || !isScheduledDue(post.scheduledAt, now)) {
        continue;
      }

      const stamp = new Date().toISOString();
      post.status = "published";
      post.publishedAt = stamp;
      post.updatedAt = stamp;
      post.lastError = undefined;
      post.date = formatDisplayDate(
        stamp,
        post.timezone || getDefaultTimezone(),
      );
      pushHistory(post, "published", "cron");
      await writePost(post);

      // Conditional index update — skip if another worker already published.
      // No-op early returns no longer rewrite the index (see withIndexMutation).
      let didPublish = false;
      await withIndexMutation((index) => {
        const current = index.posts.find((item) => item.id === entry.id);
        if (!current || current.status === "published") {
          didPublish = current?.status === "published";
          return;
        }
        if (current.status !== "scheduled") return;
        current.status = "published";
        current.publishedAt = stamp;
        current.updatedAt = stamp;
        current.lastError = undefined;
        didPublish = true;
      });

      if (didPublish) published.push(post.slug);
    } catch (error) {
      // Store-wide outages must abort the whole run — do not mark posts failed.
      if (error instanceof BlobStoreSuspendedError) throw error;
      const message =
        error instanceof Error ? error.message : "Unknown publish error";
      failed.push({ id: entry.id, error: message });
      try {
        await setManagedPostStatus(entry.id, "failed", {
          error: message,
          action: "publish-failed",
        });
      } catch {
        // Best-effort failure recording.
      }
    }
  }

  return { published, failed };
}

export async function listPublishedManagedPosts(): Promise<ManagedBlogPost[]> {
  const { data } = await readIndex();
  const published = data.posts.filter((entry) => entry.status === "published");
  const posts: ManagedBlogPost[] = [];
  for (const entry of published) {
    const post = await readPost(entry.id);
    if (post && post.status === "published") posts.push(post);
  }
  return posts;
}

export async function uploadBlogImage(
  id: string,
  file: File,
): Promise<string> {
  if (!isBlobConfigured()) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not configured");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = ext.replace(/[^a-z0-9]/gi, "") || "jpg";
  const pathname = `blog/images/${id}/${crypto.randomUUID()}.${safeExt}`;

  // Store is private — must use private access, then serve via /api/blog/media.
  await put(pathname, file, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: file.type || undefined,
  });

  return `/api/blog/media?path=${encodeURIComponent(pathname)}`;
}

export async function readBlogMedia(
  pathname: string,
): Promise<{ stream: ReadableStream<Uint8Array>; contentType: string } | null> {
  if (!isBlobConfigured()) return null;
  if (!pathname.startsWith("blog/images/")) return null;
  if (pathname.includes("..")) return null;

  try {
    const result = await get(pathname, {
      access: "private",
      useCache: false,
    });
    if (!result?.stream || result.statusCode !== 200) return null;
    return {
      stream: result.stream,
      contentType: result.blob.contentType || "application/octet-stream",
    };
  } catch {
    return null;
  }
}

export { isBlobConfigured, blobUnavailableMessage };
