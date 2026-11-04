import { NextResponse } from "next/server";
import { verifyCronSecret } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { publishDueScheduledPosts } from "@/lib/blog/store";

export async function GET(request: Request) {
  if (!verifyCronSecret(request.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await publishDueScheduledPosts();
    if (result.published.length > 0) {
      revalidateBlog(result.published);
    }
    return NextResponse.json({
      ok: true,
      published: result.published,
      failed: result.failed,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Cron publish failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
