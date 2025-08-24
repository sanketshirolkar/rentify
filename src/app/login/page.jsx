// src/app/login/page.jsx
import { redirect } from "next/navigation";

// Server-only: read session from cookie
async function getSessionServer() {
  const { cookies } = await import("next/headers");
  const jar = await cookies();
  const raw = jar.get("rentify_session")?.value;
  if (!raw) return null;
  try {
    return JSON.parse(Buffer.from(raw, "base64").toString("utf-8"));
  } catch {
    return null;
  }
}

export const metadata = { title: "Login • Rentify" };

export default async function LoginPage({ searchParams }) {
  const sp = await searchParams;
  const next = sp?.next || "";

  const session = await getSessionServer();
  if (session) {
    // Already logged in: send to ?next=... or role dashboard
    if (next) return redirect(next);
    if (session.role === "tenant") return redirect("/appointments");
    if (session.role === "owner") return redirect("/owners");
    if (session.role === "admin") return redirect("/admin");
    return redirect("/");
  }

  // Plain HTML POST lets the browser follow the redirect and store the cookie.
  const action = `/api/login${next ? `?next=${encodeURIComponent(next)}` : ""}`;

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="card p-8">
        <h1 className="mb-6 text-center text-2xl font-bold">Login</h1>

        <form action={action} method="post" className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-gray-600">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@rentify.com"
              required
              autoComplete="email"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm text-gray-600">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <button type="submit" className="btn-primary w-full">Sign in</button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <a className="underline" href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}