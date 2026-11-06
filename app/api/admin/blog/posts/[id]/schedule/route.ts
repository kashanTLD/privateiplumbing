import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { revalidateBlog } from "@/lib/blog/revalidate";
import { setManagedPostStatus } from "@/lib/blog/store";
import {
  calendarDateInTimeZone,
  getDefaultTimezone,
  isScheduledDue,
} from "@/lib/blog/timezone";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(request: Request, context: RouteContext) {
  try {
    await requireAdmin();
    const { id } = await context.params;
    const body = (await request.json()) as {
      scheduledAt?: string;
      timezone?: string;
    };
    const scheduledAt = String(body.scheduledAt ?? "").trim();
    if (!scheduledAt || Number.isNaN(Date.parse(scheduledAt))) {
      return NextResponse.json(
        { error: "Valid scheduledAt is required" },
        { status: 400 },
      );
    }

    const timezone = body.timezone
      ? String(body.timezone)
      : getDefaultTimezone();
    const scheduledDate = calendarDateInTimeZone(scheduledAt, timezone);
    const today = calendarDateInTimeZone(new Date(), timezone);
    if (scheduledDate < today) {
      return NextResponse.json(
        { error: "Publication date must be today or a future date" },
        { status: 400 },
      );
    }

    let post = await setManagedPostStatus(id, "scheduled", {
      scheduledAt,
      timezone,
      error: null,
      action: "scheduled",
    });

    // If the chosen time is already past, publish immediately.
    if (isScheduledDue(scheduledAt)) {
      post = await setManagedPostStatus(id, "published", {
        scheduledAt,
        error: null,
        action: "auto-publish-due",
      });
      revalidateBlog([post.slug]);
    }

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
