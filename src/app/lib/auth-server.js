
import { cookies } from "next/headers";

export async function getSessionServer() {
  const bag = await cookies(); 
  const raw = bag.get("rentify_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}