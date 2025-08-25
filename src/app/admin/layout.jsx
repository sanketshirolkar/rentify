// src/app/admin/layout.jsx
import Link from "next/link";

export const metadata = { title: "Admin • Rentify" };

// Server component layout for all /admin/* pages.
// Sidebar is sticky and spans the full viewport height (minus header).
export default function AdminLayout({ children }) {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-6 grid gap-6 lg:grid-cols-[220px_1fr]">
      {/* Sidebar */}
      <aside className="rounded-lg border bg-white p-3 lg:sticky lg:top-14 lg:self-start min-h-[calc(100vh-56px)]">
        <div className="text-xs mb-2 font-medium text-gray-500">Admin</div>
        <nav className="flex lg:block gap-2 lg:gap-0">
          <Link href="/admin" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">
            Dashboard
          </Link>
          <Link href="/admin/users" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">
            Manage users
          </Link>
          <Link href="/admin/properties" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">
            Manage properties
          </Link>
          <Link href="/admin/appointments" className="block rounded-md px-3 py-2 text-sm hover:bg-gray-50">
            Appointments
          </Link>
        </nav>
      </aside>

      {/* Page content */}
      <section>{children}</section>
    </div>
  );
}