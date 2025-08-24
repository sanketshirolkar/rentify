// src/app/api/flash/clear/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  // Delete flash cookie immediately
  const clear = [
    "flash_message=;",
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
    process.env.NODE_ENV === "production" ? "Secure" : "",
  ].filter(Boolean).join("; ");

  const res = NextResponse.json({ ok: true });
  res.headers.append("Set-Cookie", clear);
  return res;
}