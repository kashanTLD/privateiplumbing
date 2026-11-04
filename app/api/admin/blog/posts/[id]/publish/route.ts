import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { setManagedPostStatus } from "@/lib/blog/store";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const post = await setManagedPostStatus(id, "published", {
      scheduledAt: null,
      error: null,
      action: "publish-now",
    });
    revalidateBlog([post.slug]);
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status =
      message === "Unauthorized"
        ? 401
        : message === "Post not found"
          ? 404
          : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
