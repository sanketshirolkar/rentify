// src/app/layout.js
import "./globals.css";
import { getSessionServer } from "./lib/auth";      // unchanged
import { readFlash } from "./lib/flash";            // <-- new import
import Link from "next/link";

export const metadata = {
  title: "Rentify",
  description: "Find, list, and manage rental properties",
};

export default async function RootLayout({ children }) {
  // Read session (for header links)
  const session = await getSessionServer();

  // Read flash message set by /api/login or /api/logout
  const flash = await readFlash();

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b bg-white">
          <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            <a href="/" className="font-semibold text-lg">Rentify</a>

            <nav className="flex items-center gap-5 text-sm">
              <a href="/properties" className="text-gray-700 hover:text-black">Recent</a>
              <a href="/properties?highlight=true" className="text-gray-700 hover:text-black">Top</a>

              {/* Tenant-only link (before search) */}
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

              {/* Auth actions */}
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

        {/* Flash message (if present) */}
        {flash && (
          <div className="container mx-auto max-w-6xl px-4">
            <div className="mt-3 rounded-md bg-emerald-50 border border-emerald-200 px-4 py-2 text-emerald-800">
              {flash}
            </div>
          </div>
        )}

        <main className="container mx-auto max-w-6xl px-4 py-8">{children}</main>

        <footer className="border-t py-6 text-center text-xs text-gray-500">
          copyright ©Rentify
        </footer>
      </body>
    </html>
  );
}