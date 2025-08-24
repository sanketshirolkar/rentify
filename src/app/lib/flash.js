// src/app/lib/flash.js
// Server-only helper: READ the flash cookie (no writes here)
import { cookies } from "next/headers";

/** Read and return the flash message set by route handlers, or null. */
export async function getFlashServer() {
  const jar = await cookies();               // async in RSC
  const raw = jar.get("flash_message")?.value;
  if (!raw) return null;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}