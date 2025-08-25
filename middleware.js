// middleware.js
import { NextResponse } from "next/server";

function readRoleFromCookie(req) {
  try {
    const raw = req.cookies.get("rentify_session")?.value;
    if (!raw) return null;
    const json = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
    return json?.role || null;
  } catch {
    // Fallback for edge runtimes that don’t have Buffer
    try {
      const raw = req.cookies.get("rentify_session")?.value;
      if (!raw) return null;
      const json = JSON.parse(atob(raw));
      return json?.role || null;
    } catch {
      return null;
    }
  }
}

export function middleware(req) {
  const { pathname, search } = req.nextUrl;

  // Public
  if (
    pathname === "/" ||
    pathname === "/login" ||
    pathname === "/register" ||
    pathname.startsWith("/properties") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/api/login") ||
    pathname.startsWith("/api/logout") ||
    pathname.startsWith("/api/flash")
  ) {
    return NextResponse.next();
  }

  const hasSession = Boolean(req.cookies.get("rentify_session")?.value);
  const needsAuth =
    pathname.startsWith("/owners") ||
    pathname.startsWith("/admin");

  if (needsAuth && !hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  // Admin-only guard
  if (pathname.startsWith("/admin")) {
    const role = readRoleFromCookie(req);
    if (role !== "admin") {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname + search);
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = { matcher: ["/:path*"] };