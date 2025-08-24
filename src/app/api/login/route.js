// src/app/api/login/route.js
import { NextResponse } from "next/server";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001";

// Small helper so we can append multiple Set-Cookie headers safely
function appendCookie(resp, cookieStr) {
  resp.headers.append("Set-Cookie", cookieStr);
}

export async function POST(req) {
  const form = await req.formData();
  const email = String(form.get("email") || "").trim();
  // kept for contract completeness
  const password = String(form.get("password") || "").trim();

  if (!email) {
    return NextResponse.json({ error: "Email required" }, { status: 400 });
  }

  const r = await fetch(
    `${API_BASE}/users?email=${encodeURIComponent(email)}`,
    { cache: "no-store" }
  );
  const users = await r.json();
  const user = users?.[0];
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // ---- build session cookie (HttpOnly) ----
  const session = {
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
  };
  const value = Buffer.from(JSON.stringify(session)).toString("base64");

  const sessionCookie = [
    `rentify_session=${value}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    process.env.NODE_ENV === "production" ? "Secure" : "",
    "Max-Age=1209600", // 14 days
  ]
    .filter(Boolean)
    .join("; ");

  // ---- flash message cookie (read by layout on server, shown once) ----
  const flashCookie = [
    `flash_message=${encodeURIComponent("✅ Logged in successfully!")}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    process.env.NODE_ENV === "production" ? "Secure" : "",
    "Max-Age=60", // short-lived; layout will clear it immediately after read
  ]
    .filter(Boolean)
    .join("; ");

  // ---- compute redirect target ----
  const url = new URL(req.url);
  const next = url.searchParams.get("next");
  let redirectTo = next || "/";
  if (!next) {
    if (user.role === "tenant") redirectTo = "/appointments";
    else if (user.role === "owner") redirectTo = "/owners";
    else if (user.role === "admin") redirectTo = "/admin";
  }

  const resp = NextResponse.redirect(new URL(redirectTo, req.url));
  appendCookie(resp, sessionCookie);
  appendCookie(resp, flashCookie);
  return resp;
}