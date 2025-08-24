// src/components/owners/OwnersPropertiesList.jsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

function EditInline({ item, onClose }) {
  const [title, setTitle] = useState(item.title);
  const [price, setPrice] = useState(String(item.price));
  const [availability, setAvailability] = useState(item.availability);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSave(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/owners/properties/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          price: Number(price || 0),
          availability,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `HTTP ${res.status}`);
      }
      router.refresh();
      onClose();
    } catch (err) {
      alert(`Update failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSave} className="grid gap-2 rounded-lg border p-3 bg-gray-50">
      <div className="grid gap-1">
        <label className="text-xs text-gray-600">Title</label>
        <input
          className="rounded-md border px-2 py-1 text-sm outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="grid gap-1 sm:grid-cols-2">
        <div className="grid gap-1">
          <label className="text-xs text-gray-600">Price</label>
          <input
            type="number"
            min="0"
            className="rounded-md border px-2 py-1 text-sm outline-none"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div className="grid gap-1">
          <label className="text-xs text-gray-600">Availability</label>
          <select
            className="rounded-md border px-2 py-1 text-sm outline-none"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option>Available</option>
            <option>Not Available</option>
          </select>
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onClose} className="rounded-md border px-3 py-1 text-sm">
          Cancel
        </button>
        <button
          disabled={loading}
          className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white disabled:opacity-60"
        >
          {loading ? "Saving…" : "Save"}
        </button>
      </div>
    </form>
  );
}

export default function OwnersPropertiesList({ items }) {
  const [editingId, setEditingId] = useState(null);
  const router = useRouter();

  async function onDelete(id) {
    if (!confirm("Delete this property?")) return;
    try {
      const res = await fetch(`/api/owners/properties/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `HTTP ${res.status}`);
      }
      router.refresh();
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  }

  if (!items?.length) {
    return <p className="text-sm text-gray-500">No properties yet. Create your first one.</p>;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <article key={p.id} className="card overflow-hidden">
          <div className="relative h-40 w-full">
            <Image
              src={p.images?.[0] || "https://picsum.photos/seed/rentify/800/600"}
              alt={p.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-medium leading-tight line-clamp-1">{p.title}</h3>
            <p className="text-xs text-gray-500">
              {p.city} • {p.type}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">₹{p.price}/mo</span>
              <span
                className={`rounded-md px-2 py-0.5 text-xs ${
                  p.availability === "Available"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {p.availability}
              </span>
            </div>

            {p.verified && (
              <div className="text-[10px] inline-block rounded bg-emerald-100 px-2 py-0.5 text-emerald-700">
                Verified
              </div>
            )}

            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50"
                onClick={() => setEditingId((id) => (id === p.id ? null : p.id))}
                type="button"
              >
                {editingId === p.id ? "Close" : "Update"}
              </button>
              <button
                className="rounded-md bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                onClick={() => onDelete(p.id)}
                type="button"
              >
                Delete
              </button>
            </div>

            {editingId === p.id && (
              <div className="pt-3">
                <EditInline item={p} onClose={() => setEditingId(null)} />
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}