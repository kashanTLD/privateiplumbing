import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { uploadBlogImage } from "@/lib/blog/store";

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const form = await request.formData();
    const file = form.get("file");
    const postId = String(form.get("postId") ?? "draft");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image uploads are allowed" },
        { status: 400 },
      );
    }

    // Vercel Hobby request body limit is ~4.5MB — keep a safe margin.
    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json(
        {
          error:
            "Image must be under 4MB. Choose a smaller file — the uploader also compresses automatically.",
        },
        { status: 400 },
      );
    }

    const url = await uploadBlogImage(postId, file);
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
