import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/blog/auth";
import { setManagedPostStatus } from "@/lib/blog/store";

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
    if (Date.parse(scheduledAt) <= Date.now()) {
      return NextResponse.json(
        { error: "Publication time must be in the future" },
        { status: 400 },
      );
    }

    const post = await setManagedPostStatus(id, "scheduled", {
      scheduledAt,
      timezone: body.timezone ? String(body.timezone) : undefined,
      error: null,
      action: "scheduled",
    });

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
