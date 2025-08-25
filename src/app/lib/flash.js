
import { cookies } from "next/headers";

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