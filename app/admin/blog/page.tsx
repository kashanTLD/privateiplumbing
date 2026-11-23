import { redirect } from "next/navigation";
import { PostList } from "@/components/admin/blog/PostList";
import { isAdminAuthenticated } from "@/lib/blog/auth";
import { enqueuePublishDueJobs } from "@/lib/blog/publishDue";
import {
  isBlobConfigured,
  isBlobStoreSuspended,
  listManagedIndex,
  publishDueScheduledPosts,
} from "@/lib/blog/store";
import { revalidateBlog } from "@/lib/blog/revalidate";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/blog/login");
  }

  if (!isBlobConfigured()) {
    return (
      <div className="border border-hairline bg-panel p-6 text-sm text-muted">
        <p className="text-paper">Vercel Blob is not configured.</p>
        <p className="mt-2">
          Set <code className="text-gold">BLOB_READ_WRITE_TOKEN</code>,{" "}
          <code className="text-gold">BLOG_ADMIN_PASSWORD</code>,{" "}
          <code className="text-gold">BLOG_SESSION_SECRET</code>, and{" "}
          <code className="text-gold">CRON_SECRET</code> in your environment,
          then reload.
        </p>
      </div>
    );
  }

  // Immediately publish anything whose scheduled time has already passed.
  let publishedNow: string[] = [];
  let storeError: string | null = null;
  try {
    const result = await publishDueScheduledPosts();
    publishedNow = result.published;
    if (publishedNow.length > 0) {
      revalidateBlog(publishedNow);
    }
  } catch (error) {
    if (isBlobStoreSuspended(error)) {
      storeError =
        "Vercel Blob store is suspended (Hobby usage limits exceeded). Your managed posts are still in storage (not deleted) but cannot be read or published until the store is active again. Upgrade to Pro, or wait for the Hobby pause window to end (~30 days), then redeploy.";
    } else {
      enqueuePublishDueJobs();
    }
  }

  let posts: Awaited<ReturnType<typeof listManagedIndex>> = [];
  if (!storeError) {
    try {
      posts = await listManagedIndex();
    } catch (error) {
      storeError = isBlobStoreSuspended(error)
        ? "Vercel Blob store is suspended (Hobby usage limits exceeded). Your managed posts are still in storage (not deleted) but cannot be listed until the store is active again."
        : error instanceof Error
          ? error.message
          : "Failed to load blog index";
    }
  }

  return (
    <div className="space-y-4">
      {storeError ? (
        <p className="border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
          {storeError}
        </p>
      ) : null}
      {publishedNow.length > 0 ? (
        <p className="border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Auto-published {publishedNow.length} due post
          {publishedNow.length === 1 ? "" : "s"}:{" "}
          {publishedNow.map((slug) => `/${slug}`).join(", ")}
        </p>
      ) : null}
      {!storeError ? <PostList posts={posts} /> : null}
    </div>
  );
}
