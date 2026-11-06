import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "blog_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  const secret = process.env.BLOG_SESSION_SECRET;
  if (!secret) {
    throw new Error("BLOG_SESSION_SECRET is not configured");
  }
  return secret;
}

function getPassword(): string {
  const password = process.env.BLOG_ADMIN_PASSWORD;
  if (!password) {
    throw new Error("BLOG_ADMIN_PASSWORD is not configured");
  }
  return password;
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function encodeSession(expiresAt: number): string {
  const payload = `ok.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [flag, expiresRaw, signature] = parts;
  if (flag !== "ok") return false;
  const expiresAt = Number(expiresRaw);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) return false;

  const payload = `${flag}.${expiresRaw}`;
  const expected = sign(payload);
  try {
    return timingSafeEqual(
      Buffer.from(signature, "utf8"),
      Buffer.from(expected, "utf8"),
    );
  } catch {
    return false;
  }
}

export function verifyAdminPassword(password: string): boolean {
  try {
    return timingSafeEqual(sha256(password), sha256(getPassword()));
  } catch {
    return false;
  }
}

export async function createAdminSession(): Promise<void> {
  const expiresAt = Date.now() + MAX_AGE_SECONDS * 1000;
  const token = encodeSession(expiresAt);
  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearAdminSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE_NAME);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const jar = await cookies();
    const token = jar.get(COOKIE_NAME)?.value;
    if (!token) return false;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}

export async function requireAdmin(): Promise<void> {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    throw new Error("Unauthorized");
  }
}

export function verifyCronSecret(authHeader: string | null): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || !authHeader) return false;
  const expected = `Bearer ${secret}`;
  try {
    return timingSafeEqual(sha256(authHeader.trim()), sha256(expected));
  } catch {
    return false;
  }
}

