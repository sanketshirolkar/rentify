"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/app/lib/api";

const DEFAULT_IMAGE = "https://picsum.photos/seed/rentify/800/600";

/** Create/Edit property form (client) */
export default function AddPropertyForm({ ownerId, initial }) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [city, setCity] = useState(initial?.city || "");
  const [type, setType] = useState(initial?.type || "Apartment");
  const [price, setPrice] = useState(initial?.price || "");
  const [availability, setAvailability] = useState(
    initial?.availability || "Available"
  );
  const [images, setImages] = useState(
    (initial?.images && initial.images.join(", ")) || DEFAULT_IMAGE
  );

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim(),
        city,
        type,
        price: Number(price),
        images: (images || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        ownerId: initial?.ownerId ?? Number(ownerId),
        highlight: Boolean(initial?.highlight) || false,
        datePosted: initial?.datePosted || new Date().toISOString().slice(0, 10),
        verified: Boolean(initial?.verified) || false,
        availability,
      };

      const url = isEdit
        ? `${API_BASE}/properties/${initial.id}`
        : `${API_BASE}/properties`;
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`${method} failed`);

      // flash and refresh
      await fetch(
        `/api/flash/set?msg=${encodeURIComponent(
          isEdit ? "Property updated" : "Property created"
        )}`,
        { method: "POST" }
      );
      router.refresh();
    } catch (e) {
      console.error(e);
      setErr("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {err && <p className="text-sm text-red-600">{err}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs text-gray-600">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-600">City</label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-600">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option>Apartment</option>
            <option>House</option>
            <option>Condo</option>
            <option>Studio</option>
            <option>Villa</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-600">Price / month</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-600">Availability</label>
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
          >
            <option>Available</option>
            <option>Not Available</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-xs text-gray-600">
            Images (comma separated URLs)
          </label>
          <input
            value={images}
            onChange={(e) => setImages(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
          />
          <p className="mt-1 text-[11px] text-gray-500">
            Default used if empty: {DEFAULT_IMAGE}
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-xs text-gray-600">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-md border px-3 py-2 text-sm"
            rows={3}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          disabled={loading}
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {loading ? "Saving..." : isEdit ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

/** Collapsible “Add new property” panel with built-in toggle */
export function AddPropertyPanel({ ownerId }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Add new property</h3>
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md border px-3 py-1 text-sm"
        >
          {open ? "Close" : "Add New"}
        </button>
      </div>
      {open && (
        <div className="mt-4">
          <AddPropertyForm ownerId={ownerId} />
        </div>
      )}
    </div>
  );
}

/** Inline Update/Delete for a single property (shows edit form inline) */
export function PropertyActions({ property }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onDelete() {
    if (!confirm("Delete this property?")) return;
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE}/properties/${property.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      await fetch(
        `/api/flash/set?msg=${encodeURIComponent("Property deleted")}`,
        { method: "POST" }
      );
      router.refresh();
    } catch (e) {
      console.error(e);
      alert("Failed to delete");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-2">
      {!editing ? (
        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditing(true)}
            className="rounded-md border px-2.5 py-1 text-xs"
          >
            Update
          </button>
          <button
            onClick={onDelete}
            disabled={busy}
            className="rounded-md border px-2.5 py-1 text-xs text-red-600"
          >
            Delete
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <AddPropertyForm ownerId={property.ownerId} initial={property} />
          <div className="mt-2">
            <button
              onClick={() => setEditing(false)}
              className="text-xs underline"
            >
              Close editor
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Owner controls for a tenant appointment (Confirm / Cancel) */
export function OwnerDecisionButtons({ id, current }) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  async function update(status) {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Update failed");
      await fetch(
        `/api/flash/set?msg=${encodeURIComponent(
          `Appointment ${status}`
        )}`,
        { method: "POST" }
      );
      router.refresh();
    } catch (e) {
      console.error(e);
      alert("Failed to update");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex items-center gap-2 text-xs">
      <button
        onClick={() => update("confirmed")}
        disabled={saving || current === "confirmed"}
        className="rounded-md border px-2 py-1"
      >
        Confirm
      </button>
      <button
        onClick={() => update("cancelled")}
        disabled={saving || current === "cancelled"}
        className="rounded-md border px-2 py-1"
      >
        Cancel
      </button>
    </div>
  );
}