import { NextResponse } from "next/server";
import { readBlogMedia } from "@/lib/blog/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pathname = String(searchParams.get("path") ?? "").trim();

  if (!pathname) {
    return NextResponse.json({ error: "path is required" }, { status: 400 });
  }

  const media = await readBlogMedia(pathname);
  if (!media) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return new NextResponse(media.stream, {
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
