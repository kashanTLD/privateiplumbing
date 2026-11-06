"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { blogCategories } from "@/content/blog";
import { slugifyTitle } from "@/lib/blog/parseMarkdown";
import { BlogCardPreview } from "@/components/admin/blog/BlogCardPreview";
import { compressImageForUpload } from "@/lib/blog/compressImage";
import { readJsonResponse } from "@/lib/blog/readJsonResponse";
import {
  BLOG_TIMEZONE_LABELS,
  BLOG_TIMEZONES,
  formatDisplayDate,
  getDefaultTimezone,
  zonedDateTimeToUtcIso,
} from "@/lib/blog/timezone";
import type { ManagedBlogPost } from "@/lib/blog/types";

type FormState = {
  title: string;
  slug: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  image: string;
  imageAlt: string;
  lede: string;
  markdownSource: string;
  author: string;
  timezone: string;
  dateLocal: string;
  timeLocal: string;
};

function toLocalParts(iso?: string, timeZone = getDefaultTimezone()) {
  const date = iso ? new Date(iso) : new Date(Date.now() + 60 * 60 * 1000);
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = part.value;
  }
  return {
    dateLocal: `${map.year}-${map.month}-${map.day}`,
    timeLocal: `${map.hour}:${map.minute}`,
  };
}

function initialState(post?: ManagedBlogPost): FormState {
  const timezone = post?.timezone || getDefaultTimezone();
  const local = toLocalParts(post?.scheduledAt, timezone);
  return {
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    metaTitle: post?.metaTitle ?? "",
    metaDescription: post?.metaDescription ?? "",
    category: post?.category ?? blogCategories[0],
    image: post?.image ?? "",
    imageAlt: post?.imageAlt ?? "",
    lede: post?.lede ?? "",
    markdownSource: post?.markdownSource ?? "",
    author: post?.author ?? "Private I Plumbing",
    timezone,
    dateLocal: local.dateLocal,
    timeLocal: local.timeLocal,
  };
}

export function PostEditor({ post }: { post?: ManagedBlogPost }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => initialState(post));
  const [slugTouched, setSlugTouched] = useState(Boolean(post?.slug));
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const history = post?.history ?? [];

  const previewDate = useMemo(() => {
    try {
      const iso = zonedDateTimeToUtcIso(
        form.dateLocal,
        form.timeLocal || "09:00",
        form.timezone,
      );
      return formatDisplayDate(iso, form.timezone);
    } catch {
      return form.dateLocal || post?.date || "";
    }
  }, [form.dateLocal, form.timeLocal, form.timezone, post?.date]);

  const payloadBase = useMemo(
    () => ({
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      metaTitle: form.metaTitle || undefined,
      metaDescription: form.metaDescription || undefined,
      category: form.category,
      image: form.image,
      imageAlt: form.imageAlt,
      lede: form.lede || undefined,
      markdownSource: form.markdownSource,
      author: form.author,
      timezone: form.timezone,
    }),
    [form],
  );

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "title" && !slugTouched) {
        next.slug = slugifyTitle(String(value));
      }
      return next;
    });
  }

  async function save(status: "draft" | "scheduled" | "published") {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      let scheduledAt: string | undefined;
      if (status === "scheduled") {
        scheduledAt = zonedDateTimeToUtcIso(
          form.dateLocal,
          form.timeLocal,
          form.timezone,
        );
      }

      const body = {
        ...payloadBase,
        status,
        scheduledAt,
      };

      const response = await fetch(
        post
          ? `/api/admin/blog/posts/${post.id}`
          : "/api/admin/blog/posts",
        {
          method: post ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      const data = await readJsonResponse<{
        error?: string;
        post?: ManagedBlogPost;
      }>(response);
      if (!response.ok) throw new Error(data.error || "Save failed");

      setMessage(
        status === "draft"
          ? "Draft saved."
          : status === "scheduled"
            ? "Post scheduled."
            : "Post published.",
      );

      if (!post && data.post) {
        router.replace(`/admin/blog/${data.post.id}`);
      } else {
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function onUpload(file: File) {
    setUploading(true);
    setError(null);
    try {
      const compressed = await compressImageForUpload(file);
      const formData = new FormData();
      formData.set("file", compressed);
      formData.set("postId", post?.id || "draft");
      const response = await fetch("/api/admin/blog/upload", {
        method: "POST",
        body: formData,
      });
      const data = await readJsonResponse<{ error?: string; url?: string }>(
        response,
      );
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Upload failed");
      }
      update("image", data.url);
      if (!form.imageAlt) update("imageAlt", form.title || "Blog featured image");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const field =
    "mt-2 w-full border border-hairline bg-ink px-3 py-2.5 text-paper outline-none focus:border-gold";
  const label = "block text-sm text-muted";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/blog"
          className="text-sm text-muted hover:text-gold"
        >
          ← Back to posts
        </Link>
        {post ? (
          <p className="font-mono text-xs uppercase tracking-wide text-muted">
            Status: {post.status}
          </p>
        ) : null}
      </div>

      <BlogCardPreview
        title={form.title}
        excerpt={form.excerpt}
        category={form.category}
        image={form.image}
        imageAlt={form.imageAlt}
        date={previewDate}
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="space-y-5 border border-hairline bg-panel p-5 sm:p-6">
          <label className={label}>
            Blog title
            <input
              className={field}
              value={form.title}
              onChange={(event) => update("title", event.target.value)}
              required
            />
          </label>

          <label className={label}>
            URL slug
            <input
              className={field}
              value={form.slug}
              onChange={(event) => {
                setSlugTouched(true);
                update("slug", event.target.value);
              }}
              required
            />
          </label>

          <label className={label}>
            Meta title
            <input
              className={field}
              value={form.metaTitle}
              onChange={(event) => update("metaTitle", event.target.value)}
              placeholder="Defaults to blog title"
            />
          </label>

          <label className={label}>
            Excerpt / meta description
            <textarea
              className={`${field} min-h-24`}
              value={form.excerpt}
              onChange={(event) => update("excerpt", event.target.value)}
              required
            />
          </label>

          <label className={label}>
            Meta description override
            <textarea
              className={`${field} min-h-20`}
              value={form.metaDescription}
              onChange={(event) =>
                update("metaDescription", event.target.value)
              }
              placeholder="Optional; defaults to excerpt"
            />
          </label>

          <label className={label}>
            Intro / lede (optional)
            <textarea
              className={`${field} min-h-24`}
              value={form.lede}
              onChange={(event) => update("lede", event.target.value)}
            />
          </label>

          <label className={label}>
            Blog content (Markdown — use ## for section headings)
            <textarea
              className={`${field} min-h-80 font-mono text-sm`}
              value={form.markdownSource}
              onChange={(event) => update("markdownSource", event.target.value)}
              required
              placeholder={`Paste content here.\n\n## First section\nParagraph text...\n\n## Second section\nMore text...`}
            />
          </label>
        </div>

        <aside className="space-y-5">
          <div className="space-y-4 border border-hairline bg-panel p-5">
            <label className={label}>
              Category
              <select
                className={field}
                value={form.category}
                onChange={(event) => update("category", event.target.value)}
              >
                {blogCategories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label className={label}>
              Author
              <input
                className={field}
                value={form.author}
                onChange={(event) => update("author", event.target.value)}
              />
            </label>

            <label className={label}>
              Upload featured image
              <span className="mt-1 block text-xs text-muted">
                Prefer upload (auto-compressed under 3MB). Do not paste
                Google/Brave search links — they will not display on the live
                site.
              </span>
              <input
                type="file"
                accept="image/*"
                className="mt-2 block w-full text-sm text-muted"
                disabled={uploading}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void onUpload(file);
                }}
              />
            </label>

            <label className={label}>
              Featured image URL
              <input
                className={field}
                value={form.image}
                onChange={(event) => update("image", event.target.value)}
                required
                placeholder="Filled automatically after upload"
              />
            </label>

            <label className={label}>
              Image alt text
              <input
                className={field}
                value={form.imageAlt}
                onChange={(event) => update("imageAlt", event.target.value)}
                required
              />
            </label>

          </div>

          <div className="space-y-4 border border-hairline bg-panel p-5">
            <p className="text-xs leading-relaxed text-muted">
              Posts publish when the selected date and time have passed (Pakistan
              timezone by default). Hobby Cron runs once daily; opening this
              dashboard also publishes any overdue posts. Use{" "}
              <span className="text-paper">Publish now</span> for immediate live.
            </p>
            <label className={label}>
              Publication date
              <input
                type="date"
                className={field}
                value={form.dateLocal}
                onChange={(event) => update("dateLocal", event.target.value)}
              />
            </label>
            <label className={label}>
              Publication time
              <input
                type="time"
                className={field}
                value={form.timeLocal}
                onChange={(event) => update("timeLocal", event.target.value)}
              />
            </label>
            <label className={label}>
              Time zone
              <select
                className={field}
                value={form.timezone}
                onChange={(event) => update("timezone", event.target.value)}
              >
                {BLOG_TIMEZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {BLOG_TIMEZONE_LABELS[zone]}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void save("draft")}
                className="border border-hairline px-4 py-2.5 text-sm text-paper hover:border-gold disabled:opacity-60"
              >
                Save as Draft
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void save("scheduled")}
                className="bg-gold px-4 py-2.5 text-sm font-medium text-ink hover:bg-gold-highlight disabled:opacity-60"
              >
                Schedule Blog
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void save("published")}
                className="border border-gold/70 px-4 py-2.5 text-sm text-gold hover:bg-gold/10 disabled:opacity-60"
              >
                Publish now
              </button>
            </div>
          </div>

          {history.length > 0 ? (
            <div className="border border-hairline bg-panel p-5">
              <h3 className="font-mono text-xs tracking-[0.18em] text-gold uppercase">
                History
              </h3>
              <ul className="mt-3 space-y-2">
                {history.slice(0, 8).map((entry) => (
                  <li key={`${entry.at}-${entry.action}`} className="text-xs text-muted">
                    <span className="text-paper">{entry.action}</span>
                    <br />
                    {new Date(entry.at).toLocaleString()}
                    {entry.detail ? ` — ${entry.detail}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}
      {message ? <p className="text-sm text-emerald-300">{message}</p> : null}
      {post?.lastError ? (
        <p className="text-sm text-red-300">Last error: {post.lastError}</p>
      ) : null}
    </div>
  );
}
