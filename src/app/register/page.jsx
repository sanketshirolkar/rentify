"use client";

import { useState } from "react";
import Link from "next/link";
import { fetchJSON } from "../lib/api"; // or "@/lib/api"

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("tenant");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setOk("");
    if (!name.trim() || !email.trim() || !password.trim()) {
      setErr("Please fill all fields.");
      return;
    }
    setLoading(true);
    try {
      const existing = await fetchJSON(`/users?email=${encodeURIComponent(email.trim())}`);
      if (existing.length > 0) {
        setErr("An account with this email already exists.");
        return;
      }
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001"}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          role,
          password,
          verified: false,
        }),
      });
      if (!res.ok) throw new Error("Registration failed");
      setOk("Registered! You can now login.");
    } catch (e) {
      setErr(e.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="card p-8">
        <h1 className="mb-6 text-center text-2xl font-bold">Register</h1>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label htmlFor="name" className="mb-1 block text-sm text-gray-600">Name</label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1 block text-sm text-gray-600">Email</label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@rentify.com"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="mb-1 block text-sm text-gray-600">Password</label>
            <input
              id="reg-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="reg-role" className="mb-1 block text-sm text-gray-600">Role</label>
            <select
              id="reg-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            >
              <option value="tenant">Tenant</option>
              <option value="owner">Owner</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {err && <p role="alert" className="text-sm text-red-600">{err}</p>}
          {ok && <p className="text-sm text-green-700">{ok}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Submitting…" : "Register"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already a registered user?{" "}
          <Link href="/login" className="underline">Login</Link>
        </p>
      </div>
    </div>
  );
}