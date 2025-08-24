// src/app/api/owners/properties/[id]/route.js
import { NextResponse } from "next/server";
import { getSessionServer } from "@/app/lib/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001";

async function getProperty(id) {
  const r = await fetch(`${API_BASE}/properties/${id}`, { cache: "no-store" });
  if (!r.ok) return null;
  return r.json();
}

export async function PATCH(req, { params }) {
  const session = await getSessionServer();
  if (!session) return NextResponse.redirect(new URL("/login?next=/owners", req.url));
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Only owners can update." }, { status: 403 });
    }

  const { id } = params;
  const existing = await getProperty(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (existing.ownerId !== session.id) {
    return NextResponse.json({ error: "Not your property." }, { status: 403 });
  }

  const patch = await req.json().catch(() => ({}));

  const r = await fetch(`${API_BASE}/properties/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });

  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    return NextResponse.json({ error: j.error || `Backend ${r.status}` }, { status: 500 });
  }

  return NextResponse.json(await r.json());
}

export async function DELETE(req, { params }) {
  const session = await getSessionServer();
  if (!session) return NextResponse.redirect(new URL("/login?next=/owners", req.url));
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Only owners can delete." }, { status: 403 });
  }

  const { id } = params;
  const existing = await getProperty(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (existing.ownerId !== session.id) {
    return NextResponse.json({ error: "Not your property." }, { status: 403 });
  }

  const r = await fetch(`${API_BASE}/properties/${id}`, { method: "DELETE" });
  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    return NextResponse.json({ error: j.error || `Backend ${r.status}` }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}