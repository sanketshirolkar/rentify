// src/app/admin/properties/properties.client.jsx
"use client";

import { useState } from "react";
import { verifyProperty, deleteProperty } from "@/app/lib/api";

export default function AdminPropertiesClient({ initialProperties }) {
  const [items, setItems] = useState(initialProperties || []);
  const [busyId, setBusyId] = useState(null);

  async function onVerify(p, value) {
    setBusyId(p.id);
    try {
      const updated = await verifyProperty(p.id, value);
      setItems(prev => prev.map(x => (x.id === p.id ? updated : x)));
      await fetch(`/api/flash/set?msg=${encodeURIComponent(value ? "Property verified" : "Verification removed")}`, { method: "POST" });
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(p) {
    if (!confirm(`Delete property "${p.title}"?`)) return;
    setBusyId(p.id);
    try {
      await deleteProperty(p.id);
      setItems(prev => prev.filter(x => x.id !== p.id));
      await fetch(`/api/flash/set?msg=${encodeURIComponent("Property deleted")}`, { method: "POST" });
    } finally {
      setBusyId(null);
    }
  }

  if (!items.length) return <p className="text-sm text-gray-500">No properties.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Manage properties</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(p => (
          <article key={p.id} className="card overflow-hidden">
            {p.images?.[0] && (
              <img src={p.images[0]} alt={p.title} className="h-40 w-full object-cover" />
            )}
            <div className="p-4 space-y-2">
              <h3 className="font-semibold leading-tight line-clamp-1">{p.title}</h3>
              <p className="text-xs text-gray-600">{p.city} • {p.type}</p>
              <p className="text-sm font-medium">₹{p.price}/mo</p>
              <div className="flex items-center justify-between pt-2">
                {p.verified ? (
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">Verified</span>
                ) : (
                  <span className="rounded bg-yellow-50 px-2 py-0.5 text-xs text-yellow-700">Pending</span>
                )}
                <div className="flex items-center gap-2">
                  {!p.verified ? (
                    <button
                      onClick={() => onVerify(p, true)}
                      disabled={busyId === p.id}
                      className="rounded border px-2 py-1 text-xs"
                    >
                      Approve
                    </button>
                  ) : (
                    <button
                      onClick={() => onVerify(p, false)}
                      disabled={busyId === p.id}
                      className="rounded border px-2 py-1 text-xs"
                    >
                      Unverify
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(p)}
                    disabled={busyId === p.id}
                    className="rounded border px-2 py-1 text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}