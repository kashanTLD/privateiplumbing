import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import {
  deleteManagedPost,
  getManagedPost,
  updateManagedPost,
} from "@/lib/blog/store";
import { validateBlogPostInput } from "@/lib/blog/validate";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const post = await getManagedPost(id);
    if (!post) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = (await request.json()) as Record<string, unknown>;
    const input = validateBlogPostInput(body);
    const previous = await getManagedPost(id);
    const post = await updateManagedPost(id, input);
    const slugs = [post.slug];
    if (previous && previous.slug !== post.slug) slugs.push(previous.slug);
    if (
      post.status === "published" ||
      previous?.status === "published"
    ) {
      revalidateBlog(slugs);
    }
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status =
      message === "Unauthorized"
        ? 401
        : message === "Post not found"
          ? 404
          : message.includes("required") ||
              message.includes("Invalid") ||
              message.includes("already") ||
              message.includes("reserved") ||
              message.includes("future") ||
              message.includes("Content")
            ? 400
            : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const existing = await getManagedPost(id);
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    await deleteManagedPost(id);
    if (existing.status === "published") {
      revalidateBlog([existing.slug]);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
