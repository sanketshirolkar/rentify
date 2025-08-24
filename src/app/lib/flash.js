// src/app/lib/flash.js
"use server";

import { cookies } from "next/headers";

export async function setFlash(message) {
  cookies().set("flash_message", message, { path: "/" });
}

export async function getFlash() {
  const store = cookies();
  const msg = store.get("flash_message")?.value;
  if (msg) {
    // clear after reading once
    store.set("flash_message", "", { path: "/", maxAge: -1 });
  }
  return msg || null;
}