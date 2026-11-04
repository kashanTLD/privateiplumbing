import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/blog/LoginForm";
import { isAdminAuthenticated } from "@/lib/blog/auth";

export default async function AdminBlogLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/blog");
  }

  return <LoginForm />;
}
