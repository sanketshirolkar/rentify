// src/app/layout.js
import "./globals.css";
import { getSessionServer } from "./lib/auth";  // server-only helper (cookie-based)
import { getFlashServer } from "./lib/flash";   // server helper for one-time flash
import FlashBanner from "@/components/FlashBanner";
import Providers from "./Providers";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Rentify",
    template: "%s • Rentify",
  },
  description: "Find, list, and manage rental properties",
  alternates: {
    canonical: "/",
  },
  themeColor: "#ffffff",
  openGraph: {
    type: "website",
    url: "/",
    title: "Rentify",
    description: "Find, list, and manage rental properties",
    siteName: "Rentify",
    images: [
      {
        url: "/og.png", // optional: drop a simple banner at public/og.png
        width: 1200,
        height: 630,
        alt: "Rentify",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rentify",
    description: "Find, list, and manage rental properties",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export default async function RootLayout({ children }) {
  const session = await getSessionServer(); // { id, role, name, email } | null
  const flash = await getFlashServer();     // string | null

  const isTenant = session?.role === "tenant";
  const isOwner  = session?.role === "owner";

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <Providers initialSession={session}>
          <FlashBanner message={flash || ""} />

          {/* Header */}
          <header className="sticky top-0 z-10 border-b bg-white">
            <div className="container mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
              <a href="/" className="font-semibold text-lg">Rentify</a>

              <nav className="flex items-center gap-5 text-sm">
                {/* Common */}
                <a href="/properties" className="text-gray-700 hover:text-black">Recent</a>
                <a href="/properties?highlight=true" className="text-gray-700 hover:text-black">Top</a>

                {/* Tenant-only: My Appointments (before search) */}
                {isTenant && (
                  <a href="/appointments" className="text-gray-700 hover:text-black">My Appointments</a>
                )}

                {/* Owner-only: My Properties */}
                {isOwner && (
                  <a href="/owners" className="text-gray-700 hover:text-black">My Properties</a>
                )}

                {/* Admin link */}
                {session?.role === "admin" && (
                  <a href="/admin" className="text-gray-700 hover:text-black">Admin</a>
                )}

                {/* search */}
                <div className="relative">
                  <input
                    placeholder="search"
                    className="h-9 w-44 rounded-md border border-gray-300 px-3 outline-none"
                  />
                  <span className="absolute -bottom-1 left-0 h-0.5 w-12 bg-yellow-300"></span>
                </div>

                {/* Auth */}
                {!session ? (
                  <a href="/login" className="font-medium hover:underline">Login</a>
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

          {/* Page content */}
          <main className="container mx-auto max-w-6xl px-4 py-8">{children}</main>

          <footer className="border-t py-6 text-center text-xs text-gray-500">
            copyright ©Rentify
          </footer>
        </Providers>
      </body>
    </html>
  );
}