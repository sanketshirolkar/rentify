// src/app/lib/flash.js
import { cookies } from "next/headers";

/**
 * Read the short‑lived flash message set by a route handler.
 * IMPORTANT: Do NOT modify cookies here (server components can't).
 * We rely on the very small Max‑Age set by the route to expire it.
 */
export async function readFlash() {
  const jar = await cookies(); // async in RSC
  const raw = jar.get("flash_message")?.value;
  if (!raw) return null;

  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}