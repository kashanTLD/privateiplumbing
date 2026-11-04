"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { BlogIndexEntry, BlogPostStatus } from "@/lib/blog/types";

const FILTERS: Array<BlogPostStatus | "all"> = [
  "all",
  "draft",
  "scheduled",
  "published",
  "failed",
];

function statusClass(status: BlogPostStatus) {
  switch (status) {
    case "published":
      return "text-emerald-300";
    case "scheduled":
      return "text-sky-300";
    case "failed":
      return "text-red-300";
    default:
      return "text-muted";
  }
}

export function PostList({ posts }: { posts: BlogIndexEntry[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<BlogPostStatus | "all">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return posts;
    return posts.filter((post) => post.status === filter);
  }, [filter, posts]);

  async function runAction(
    id: string,
    path: string,
    method: "POST" | "DELETE" = "POST",
  ) {
    setBusyId(id);
    setError(null);
    try {
      const response = await fetch(`/api/admin/blog/posts/${id}${path}`, {
        method,
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error || "Action failed");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/blog/logout", { method: "POST" });
    router.replace("/admin/blog/login");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`border px-3 py-1.5 text-xs tracking-wide uppercase ${
                filter === item
                  ? "border-gold bg-gold text-ink"
                  : "border-hairline text-muted hover:border-gold hover:text-gold"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/blog/new"
            className="bg-gold px-4 py-2 text-sm font-medium text-ink hover:bg-gold-highlight"
          >
            New post
          </Link>
          <button
            type="button"
            onClick={logout}
            className="border border-hairline px-4 py-2 text-sm text-muted hover:border-gold hover:text-gold"
          >
            Log out
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-red-300">{error}</p> : null}

      {filtered.length === 0 ? (
        <p className="border border-hairline bg-panel p-6 text-sm text-muted">
          No posts in this filter.
        </p>
      ) : (
        <ul className="divide-y divide-hairline border border-hairline bg-panel">
          {filtered.map((post) => (
            <li
              key={post.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-medium text-paper">{post.title}</p>
                <p className="mt-1 font-mono text-xs text-muted">
                  /{post.slug} ·{" "}
                  <span className={statusClass(post.status)}>{post.status}</span>
                  {post.scheduledAt
                    ? ` · ${new Date(post.scheduledAt).toLocaleString()}`
                    : null}
                </p>
                {post.lastError ? (
                  <p className="mt-1 text-xs text-red-300">{post.lastError}</p>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/admin/blog/${post.id}`}
                  className="border border-hairline px-3 py-1.5 text-xs text-gold hover:border-gold"
                >
                  Edit
                </Link>
                {post.status !== "published" ? (
                  <button
                    type="button"
                    disabled={busyId === post.id}
                    onClick={() => runAction(post.id, "/publish")}
                    className="border border-hairline px-3 py-1.5 text-xs text-paper hover:border-gold"
                  >
                    Publish now
                  </button>
                ) : null}
                {post.status === "scheduled" ? (
                  <button
                    type="button"
                    disabled={busyId === post.id}
                    onClick={() => runAction(post.id, "/cancel")}
                    className="border border-hairline px-3 py-1.5 text-xs text-paper hover:border-gold"
                  >
                    Cancel
                  </button>
                ) : null}
                {post.status === "failed" ? (
                  <button
                    type="button"
                    disabled={busyId === post.id}
                    onClick={() => runAction(post.id, "/publish")}
                    className="border border-hairline px-3 py-1.5 text-xs text-paper hover:border-gold"
                  >
                    Retry
                  </button>
                ) : null}
                <button
                  type="button"
                  disabled={busyId === post.id}
                  onClick={() => {
                    if (confirm(`Delete “${post.title}”?`)) {
                      void runAction(post.id, "", "DELETE");
                    }
                  }}
                  className="border border-hairline px-3 py-1.5 text-xs text-red-300 hover:border-red-300"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
