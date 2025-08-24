// src/app/api/appointments/[id]/route.js
import { NextResponse } from "next/server";

const BASE =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_BASE) ||
  "http://localhost:3001";

export async function PATCH(_request, { params }) {
  // params is async in RSC handlers in Next 15
  const { id } = await params;

  const payload = await _request.json().catch(() => ({}));
  const body = { ...payload };
  // default to cancelled if not provided
  if (!("status" in body)) body.status = "cancelled";

  const res = await fetch(`${BASE}/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: `Failed to update appointment #${id}` },
      { status: 500 }
    );
  }

  const data = await res.json();
  return NextResponse.json(data, { status: 200 });
}