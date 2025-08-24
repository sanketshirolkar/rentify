// src/components/owners/AddPropertyClient.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AddPropertyForm from "@/components/owners/AddPropertyForm";

export default function AddPropertyClient({ ownerId }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Add New Property
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-lg border bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Add Property</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm underline"
              >
                Close
              </button>
            </div>

            <AddPropertyForm
              ownerId={ownerId}
              onSuccess={() => {
                setOpen(false);
                router.refresh();
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}