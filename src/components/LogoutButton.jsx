// src/components/LogoutButton.jsx
"use client";

import { useRouter } from "next/navigation";
import { clearSessionCookieClient } from "@/app/lib/auth";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    try {
      // clear both client & server, then go Home and refresh header
      clearSessionCookieClient();
      await fetch("/api/logout", { method: "POST" });
    } catch {}
    router.push("/");
    router.refresh();
  }

  return (
    <button onClick={handleLogout} className="text-red-600 hover:underline">
      Logout
    </button>
  );
}