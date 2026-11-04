import { redirect } from "next/navigation";
import { PostEditor } from "@/components/admin/blog/PostEditor";
import { isAdminAuthenticated } from "@/lib/blog/auth";

export const dynamic = "force-dynamic";

export default async function AdminBlogNewPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/blog/login");
  }

  return <PostEditor />;
}
