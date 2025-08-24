// src/app/layout.js
import "./globals.css";
import Link from "next/link";
import { getSessionServer } from "./lib/auth";
import { getFlashServer } from "./lib/flash";
import FlashBanner from "@/components/FlashBanner";

export const metadata = {
  title: "Rentify",
  description: "Find, list, and manage rental properties",
};

export default async function RootLayout({ children }) {
  const session = await getSessionServer();
  const flash = await getFlashServer(); // string | null

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Floating auto-dismiss flash */}
        <FlashBanner message={flash || ""} />

        <header className="sticky top-0 z-10 border-b bg-white">
          <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <a href="/" className="font-semibold text-lg">Rentify</a>

            <nav className="flex items-center gap-5 text-sm">
              <a href="/properties" className="text-gray-700 hover:text-black">Recent</a>
              <a href="/properties?highlight=true" className="text-gray-700 hover:text-black">Top</a>

              {/* Tenant-only link BEFORE search box */}
              {session?.role === "tenant" && (
                <Link href="/appointments" className="text-gray-700 hover:text-black">
                  My Appointments
                </Link>
              )}

              <div className="relative">
                <input
                  placeholder="search"
                  className="h-9 w-44 rounded-md border border-gray-300 px-3 outline-none"
                />
                <span className="absolute -bottom-1 left-0 h-0.5 w-12 bg-yellow-300"></span>
              </div>

              {!session ? (
                <Link href="/login" className="font-medium hover:underline">Login</Link>
              ) : (
                <form action="/api/logout" method="post">
                  <button type="submit" className="font-medium text-red-600 hover:underline">
                    Logout
                  </button>
                </form>
              )}
            </nav>
          </div>
        </header>

        <main className="container mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="border-t py-6 text-center text-xs text-gray-500">
          copyright ©Rentify
        </footer>
      </body>
    </html>
  );
}