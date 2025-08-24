// src/app/layout.js
import "./globals.css";
import { getSessionServer } from "./lib/auth";

export const metadata = {
  title: "Rentify",
  description: "Find, list, and manage rental properties",
};

export default async function RootLayout({ children }) {
  const session = await getSessionServer();

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b bg-white">
          <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
            {/* Logo */}
            <a href="/" className="font-semibold text-lg">
              Rentify
            </a>

            {/* Nav */}
            <nav className="flex items-center gap-5 text-sm">
              {/* Recent & Top always visible */}
              <a href="/properties" className="text-gray-700 hover:text-black">
                Recent
              </a>
              <a
                href="/properties?highlight=true"
                className="text-gray-700 hover:text-black"
              >
                Top
              </a>

              {/* Tenant-only: My Appointments */}
              {session?.role === "tenant" && (
                <a
                  href="/appointments"
                  className="text-gray-700 hover:text-black"
                >
                  My Appointments
                </a>
              )}

              {/* Search box */}
              <div className="relative">
                <input
                  placeholder="search"
                  className="h-9 w-44 rounded-md border border-gray-300 px-3 outline-none"
                />
                <span className="absolute -bottom-1 left-0 h-0.5 w-12 bg-yellow-300"></span>
              </div>

              {/* Auth actions */}
              {!session ? (
                <a href="/login" className="font-medium hover:underline">
                  Login
                </a>
              ) : (
                <form action="/api/logout" method="post">
                  <button
                    type="submit"
                    className="font-medium text-red-600 hover:underline"
                  >
                    Logout
                  </button>
                </form>
              )}
            </nav>
          </div>
        </header>

        {/* Page content */}
        <main className="container mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t py-6 text-center text-xs text-gray-500">
          copyright ©Rentify
        </footer>
      </body>
    </html>
  );
}