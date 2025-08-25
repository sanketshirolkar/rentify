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

// --- Admin helpers (add below your existing exports) ---

// Users
export async function fetchAllUsers() {
  return fetchJSON(`/users?_sort=id&_order=asc`);
}
export async function updateUser(id, partial) {
  const res = await fetch(`${API_BASE}/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partial),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
export async function deleteUser(id) {
  const res = await fetch(`${API_BASE}/users/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return true;
}

// Properties
export async function fetchAllPropertiesAdmin() {
  return fetchJSON(`/properties?_sort=datePosted&_order=desc`);
}
export async function verifyProperty(id, verified = true) {
  const res = await fetch(`${API_BASE}/properties/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ verified }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
export async function deleteProperty(id) {
  const res = await fetch(`${API_BASE}/properties/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return true;
}

// Appointments
export async function fetchAllAppointmentsAdmin() {
  return fetchJSON(`/appointments?_sort=timestamp&_order=desc`);
}