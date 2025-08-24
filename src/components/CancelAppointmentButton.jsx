"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

export default function CancelButton({ id }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          try {
            const res = await fetch(`/api/appointments/${id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ status: "cancelled" }),
            });
            // If the API route doesn’t exist or fails, don’t navigate – just refresh UI
            if (!res.ok) throw new Error("Cancel failed");
          } catch (_) {
            // no-op: keep UX simple; list will still refresh
          } finally {
            router.refresh(); // re-render the server component list
          }
        })
      }
      className="rounded-md border px-3 py-1 text-sm hover:bg-gray-50 disabled:opacity-60"
    >
      {isPending ? "Cancelling…" : "Cancel"}
    </button>
  );
}