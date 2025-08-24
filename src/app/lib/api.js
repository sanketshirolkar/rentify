// src/app/lib/api.js
export const API_BASE =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_BASE) ||
  "http://localhost:3001";

export async function fetchJSON(path, init) {
  const url = path.startsWith("http") ? path : `${API_BASE}${path}`;
  const res = await fetch(url, { cache: "no-store", ...init });
  if (!res.ok) throw new Error(`HTTP ${res.status} • ${url}`);
  return res.json();
}

/* ---------- RECENT ---------- */
export async function fetchRecent4() {
  return fetchJSON(`/properties?_sort=datePosted&_order=desc&_limit=4`);
}
export async function fetchAllRecent() {
  return fetchJSON(`/properties?_sort=datePosted&_order=desc`);
}

/* ---------- TOP / FEATURED ---------- */
export async function fetchAllTop() {
  return fetchJSON(`/properties?highlight=true&_sort=datePosted&_order=desc`);
}

// --- Appointments ---
// POST /appointments  → create a new viewing request
export async function createAppointment({
  propertyId,
  userId,
  ownerId,
  scheduledDate, // ISO date string "YYYY-MM-DD"
}) {
  const payload = {
    propertyId,
    userId,
    ownerId,
    status: "pending",
    scheduledDate,
    timestamp: new Date().toISOString(),
  };

  return fetchJSON("/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

// Update an appointment's status: "pending" | "confirmed" | "cancelled"
export async function updateAppointmentStatus(id, status) {
  const res = await fetch(`${API_BASE}/appointments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}