import { redirect } from "next/navigation";
import { PostList } from "@/components/admin/blog/PostList";
import { isAdminAuthenticated } from "@/lib/blog/auth";
import { isBlobConfigured, listManagedIndex } from "@/lib/blog/store";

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

  const posts = await listManagedIndex();
  return <PostList posts={posts} />;
}
