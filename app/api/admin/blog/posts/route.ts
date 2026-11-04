import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import {
  createManagedPost,
  listManagedIndex,
} from "@/lib/blog/store";
import { validateBlogPostInput } from "@/lib/blog/validate";

export async function GET() {
  try {
    await requireAdmin();
    const posts = await listManagedIndex();
    return NextResponse.json({ posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = (await request.json()) as Record<string, unknown>;
    const input = validateBlogPostInput(body);
    const post = await createManagedPost(input);
    if (post.status === "published") {
      revalidateBlog([post.slug]);
    }
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    const status =
      message === "Unauthorized"
        ? 401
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
