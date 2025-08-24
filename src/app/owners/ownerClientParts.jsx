"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { API_BASE } from "@/app/lib/api";

export function OwnerDecisionButtons({ id, current }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function decide(next) {
    startTransition(async () => {
      await fetch(`${API_BASE}/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      router.refresh();
    });
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => decide("confirmed")}
        disabled={pending || current === "confirmed"}
        className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50 disabled:opacity-50"
      >
        Accept
      </button>
      <button
        onClick={() => decide("cancelled")}
        disabled={pending || current === "cancelled"}
        className="rounded-md border px-2 py-1 text-xs hover:bg-gray-50 disabled:opacity-50"
      >
        Reject
      </button>
    </div>
  );
}

export function DeletePropertyButton({ id }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function remove() {
    if (!confirm("Delete this property?")) return;
    startTransition(async () => {
      await fetch(`${API_BASE}/properties/${id}`, { method: "DELETE" });
      router.refresh();
    });
  }

  return (
    <button
      onClick={remove}
      disabled={pending}
      className="rounded-md bg-red-600 px-3 py-1.5 text-white hover:bg-red-700 disabled:opacity-60"
    >
      Delete
    </button>
  );
}

export function UpdatePropertyButton({ id }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  async function toggleAvailability() {
    startTransition(async () => {
      await fetch(`${API_BASE}/properties/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ availability: "Available" }),
      });
      router.refresh();
    });
  }

  return (
    <button
      onClick={toggleAvailability}
      disabled={pending}
      className="rounded-md border px-3 py-1.5 hover:bg-gray-50 disabled:opacity-60"
    >
      Update
    </button>
  );
}