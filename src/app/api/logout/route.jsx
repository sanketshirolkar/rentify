// src/app/api/logout/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  const del = ["rentify_session=;", "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=0"].join("; ");
  const resp = NextResponse.redirect(new URL("/", req.url));
  resp.headers.append("Set-Cookie", del);
  return resp;
}