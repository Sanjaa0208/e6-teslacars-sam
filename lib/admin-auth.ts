import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Email + password login for /admin until Supabase Auth replaces it.
// The credentials live only in ADMIN_EMAIL / ADMIN_PASSWORD (.env.local / Vercel env), never in the code or browser.

const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

function credentials(): { email: string; password: string } | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  return email && password ? { email, password } : null;
}

/** Fixed-length hash of email + password, so comparisons take the same time for any input. */
function hash(email: string, password: string, purpose: string): Buffer {
  return createHmac("sha256", password).update(`${purpose}:${email.trim().toLowerCase()}`).digest();
}

export function adminConfigured(): boolean {
  return credentials() !== null;
}

export function credentialsMatch(email: string, password: string): boolean {
  const c = credentials();
  if (!c) return false;
  // Check both, always: don't reveal which one was wrong.
  const emailOk = timingSafeEqual(hash(email, "", "email"), hash(c.email, "", "email"));
  const passwordOk = timingSafeEqual(hash(c.email, password, "password"), hash(c.email, c.password, "password"));
  return emailOk && passwordOk;
}

function sessionToken(c: { email: string; password: string }): Buffer {
  return hash(c.email, c.password, "session");
}

export async function startSession(): Promise<void> {
  const c = credentials();
  if (!c) return;
  (await cookies()).set(COOKIE, sessionToken(c).toString("hex"), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const c = credentials();
  const value = (await cookies()).get(COOKIE)?.value;
  if (!c || !value || !/^[0-9a-f]{64}$/.test(value)) return false;
  return timingSafeEqual(Buffer.from(value, "hex"), sessionToken(c));
}

/** Call at the top of every admin page and server action. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}
