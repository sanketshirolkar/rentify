// Server-only route to manage the rentify_session cookie
import { NextResponse } from "next/server";

const COOKIE_NAME = "rentify_session";

export async function GET() {
  // Return current session (if any) – useful for debugging
  const res = NextResponse.json({ ok: true });
  const raw = res.cookies.get(COOKIE_NAME)?.value ?? null;
  return NextResponse.json({ session: raw ? JSON.parse(raw) : null });
}

export async function POST(req) {
  // Body should be a small JSON: { id, role, name, email }
  const data = await req.json();
  // Basic shape guard
  if (!data?.id || !data?.role || !data?.email) {
    return NextResponse.json({ error: "Invalid session payload" }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: COOKIE_NAME,
    value: JSON.stringify({
      id: data.id,
      role: data.role,
      name: data.name || "",
      email: data.email,
    }),
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set({
    name: COOKIE_NAME,
    value: "",
    path: "/",
    maxAge: 0,
  });
  return res;
}