// src/components/BookingForm.jsx
"use client";

import { useState } from "react";
import { createAppointment } from "../app/lib/api";

export default function BookingForm({ propertyId, ownerId, userId, propertyTitle }) {
  const [date, setDate] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [ok, setOk] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr(""); setOk("");

    if (!date) { setErr("Please choose a date."); return; }

    setSubmitting(true);
    try {
      const payload = {
        propertyId,
        userId,
        ownerId,
        status: "pending",
        scheduledDate: date,
        timestamp: new Date().toISOString(),
      };
      const created = await createAppointment(payload);
      setOk("Appointment requested! We’ll confirm soon.");
      // Optionally route to My Appointments:
      // window.location.href = "/appointments";
    } catch (e) {
      setErr(e.message || "Failed to book. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-4">
      <div className="flex items-center gap-3">
        <label className="w-28 text-sm text-gray-600">Date</label>
        <input
          type="date"
          className="rounded-md border px-3 py-2 text-sm outline-none"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary disabled:opacity-60"
      >
        {submitting ? "Booking..." : "Submit"}
      </button>

      {ok && <p className="text-sm text-green-700">{ok}</p>}
      {err && <p className="text-sm text-red-600">{err}</p>}
    </form>
  );
}