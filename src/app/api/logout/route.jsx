// src/app/api/logout/route.js
import { NextResponse } from "next/server";

function appendCookie(resp, cookieStr) {
  resp.headers.append("Set-Cookie", cookieStr);
}

export async function POST(req) {
  // delete the session cookie
  const clearSession = ["rentify_session=;", "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"]
    .join("; ");

  // set a flash message for next page load
  const flashCookie = [
    `flash_message=${encodeURIComponent("✅ Logged out successfully!")}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    process.env.NODE_ENV === "production" ? "Secure" : "",
    "Max-Age=60",
  ]
    .filter(Boolean)
    .join("; ");

  const resp = NextResponse.redirect(new URL("/", req.url));
  appendCookie(resp, clearSession);
  appendCookie(resp, flashCookie);
  return resp;
}