// src/components/owners/EditPropertyButton.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AddPropertyForm from "@/components/owners/AddPropertyForm";

export default function EditPropertyButton({ property }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
      >
        Update
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-lg border bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Update Property</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm underline"
              >
                Close
              </button>
            </div>

            <AddPropertyForm
              ownerId={String(property.ownerId)}
              initial={property}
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