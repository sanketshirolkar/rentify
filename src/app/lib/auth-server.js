// src/app/lib/auth-server.js
// Server-only helpers for reading the session cookie.
import { cookies } from "next/headers";

/** Read session on the server. Returns { id, role, name, email } or null */
export async function getSessionServer() {
  const bag = await cookies(); // Next 15: await the header helpers
  const raw = bag.get("rentify_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}