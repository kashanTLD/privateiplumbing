import { NextResponse } from "next/server";
import { verifyCronSecret } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { publishDueScheduledPosts } from "@/lib/blog/store";

async function handleCron(request: Request) {
  if (!verifyCronSecret(request.headers.get("authorization"))) {
    return NextResponse.json(
      {
        error: "Unauthorized",
        hint: "Set CRON_SECRET in Vercel env. Cron sends Authorization: Bearer <CRON_SECRET>.",
      },
      { status: 401 },
    );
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
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Cron publish failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return handleCron(request);
}

export async function POST(request: Request) {
  return handleCron(request);
}
