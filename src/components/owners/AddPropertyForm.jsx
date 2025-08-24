"use client";

import { useState } from "react";
import { API_BASE } from "@/app/lib/api";
import { useRouter } from "next/navigation";

export default function AddPropertyForm({ ownerId, onSuccess }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    city: "",
    type: "Apartment",
    price: "",
    availability: "Available",
    // 👇 default placeholder image already set
    images: "https://picsum.photos/800/600?random=1",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...form,
        ownerId,
        price: Number(form.price),
        images: form.images
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean), // string → array
        datePosted: new Date().toISOString(),
        verified: false,
      };

      const res = await fetch(`${API_BASE}/properties`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to create property");

      onSuccess?.(); 
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-md bg-white shadow">
      <h2 className="text-lg font-semibold">Add New Property</h2>

      <input
        placeholder="Title"
        className="w-full border px-3 py-2 rounded-md"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <input
        placeholder="City"
        className="w-full border px-3 py-2 rounded-md"
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
        required
      />

      <select
        className="w-full border px-3 py-2 rounded-md"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option>Apartment</option>
        <option>House</option>
        <option>Villa</option>
        <option>Studio</option>
      </select>

      <input
        type="number"
        placeholder="Price (per month)"
        className="w-full border px-3 py-2 rounded-md"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        required
      />

      <select
        className="w-full border px-3 py-2 rounded-md"
        value={form.availability}
        onChange={(e) => setForm({ ...form, availability: e.target.value })}
      >
        <option>Available</option>
        <option>Not Available</option>
      </select>

      <textarea
        placeholder="Image URLs (comma separated)"
        className="w-full border px-3 py-2 rounded-md"
        value={form.images}
        onChange={(e) => setForm({ ...form, images: e.target.value })}
      />

      <textarea
        placeholder="Description"
        className="w-full border px-3 py-2 rounded-md"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : "Create Property"}
      </button>
    </form>
  );
}