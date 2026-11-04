import { notFound, redirect } from "next/navigation";
import { PostEditor } from "@/components/admin/blog/PostEditor";
import { isAdminAuthenticated } from "@/lib/blog/auth";
import { getManagedPost } from "@/lib/blog/store";

export const dynamic = "force-dynamic";

export default async function AdminBlogEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/blog/login");
  }

  const { id } = await params;
  const post = await getManagedPost(id);
  if (!post) notFound();

  return <PostEditor post={post} />;
}
