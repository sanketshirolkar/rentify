// src/app/api/owners/properties/route.js
import { NextResponse } from "next/server";
import { getSessionServer } from "@/app/lib/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001";

export async function POST(req) {
  const session = await getSessionServer();
  if (!session) return NextResponse.redirect(new URL("/login?next=/owners", req.url));
  if (session.role !== "owner") {
    return NextResponse.json({ error: "Only owners can create properties." }, { status: 403 });
  }

  const b = await req.json().catch(() => ({}));
  const payload = {
    title: String(b.title || "").trim(),
    description: String(b.description || "").trim(),
    city: String(b.city || "").trim(),
    type: String(b.type || "Apartment"),
    price: Number(b.price || 0),
    images: Array.isArray(b.images) ? b.images : [],
    ownerId: session.id,
    highlight: false,
    datePosted: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
    verified: false,
    availability: b.availability === "Not Available" ? "Not Available" : "Available",
  };

  if (!payload.title || !payload.city) {
    return NextResponse.json({ error: "Title and City are required." }, { status: 400 });
  }

  const r = await fetch(`${API_BASE}/properties`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!r.ok) {
    const j = await r.json().catch(() => ({}));
    return NextResponse.json({ error: j.error || `Backend ${r.status}` }, { status: 500 });
  }

  return NextResponse.json(await r.json());
}