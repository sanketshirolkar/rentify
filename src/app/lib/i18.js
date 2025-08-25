import { cookies, headers } from "next/headers";
import { messages } from "@/i18n/messages";


export async function getLocaleServer() {
  const store = await cookies();
  const fromCookie = store.get("NEXT_LOCALE")?.value;
  if (fromCookie && messages[fromCookie]) return fromCookie;

  const h = await headers();
  const al = h.get("accept-language") || "";
  const first = al.split(",")[0]?.trim().slice(0,2).toLowerCase();
  if (first && Object.keys(messages).includes(first)) return first;
  return "en";
}

export async function tServer(key) {
  const locale = await getLocaleServer();
  return messages[locale]?.[key] ?? key;
}