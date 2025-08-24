// src/components/owners/OwnerDeleteButton.jsx
"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/app/lib/api";

export default function OwnerDeleteButton({ id }) {
  const router = useRouter();
  const [isPending, start] = useTransition();
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    if (!confirm("Delete this property?")) return;
    setBusy(true);
    const r = await fetch(`${API_BASE}/properties/${id}`, { method: "DELETE" });
    setBusy(false);
    if (!r.ok) {
      alert("Failed to delete property");
      return;
    }
    start(() => router.refresh());
  }

  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={busy || isPending}
      className="inline-flex items-center rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700 disabled:opacity-60"
    >
      Delete
    </button>
  );
}