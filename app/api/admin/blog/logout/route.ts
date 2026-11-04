import { NextResponse } from "next/server";
import { clearAdminSession, requireAdmin } from "@/lib/blog/auth";

export async function POST() {
  try {
    await requireAdmin();
    await clearAdminSession();
    return NextResponse.json({ ok: true });
  } catch {
    await clearAdminSession();
    return NextResponse.json({ ok: true });
  }
}
