export function getSessionClient() {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(/(?:^|;\s*)rentify_session=([^;]+)/);
  if (!m) return null;
  try {
    return JSON.parse(Buffer.from(m[1], "base64").toString("utf-8"));
  } catch {
    return null;
  }
}

export async function getSessionServer() {
  const { cookies } = await import("next/headers");
  const jar = await cookies();
  const raw = jar.get("rentify_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64").toString("utf-8"));
  } catch {
    return null;
  }
}

/** Tiny helper for middleware (takes RequestCookies-like object) */
export function readSessionFromCookies(cookiesLike) {
  const raw = cookiesLike.get?.("rentify_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64").toString("utf-8"));
  } catch {
    return null;
  }
}