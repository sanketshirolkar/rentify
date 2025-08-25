// src/app/admin/users/users.client.jsx
"use client";

import { useState, useTransition } from "react";
import { updateUser, deleteUser } from "@/app/lib/api";

export default function AdminUsersClient({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers || []);
  const [busyId, setBusyId] = useState(null);
  const [isPending, startTransition] = useTransition();

  async function onVerify(u) {
    setBusyId(u.id);
    try {
      const updated = await updateUser(u.id, { verified: true });
      setUsers(prev => prev.map(x => (x.id === u.id ? updated : x)));
      await fetch(`/api/flash/set?msg=${encodeURIComponent("User verified")}`, { method: "POST" });
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(u) {
    if (!confirm(`Delete user "${u.name}"?`)) return;
    setBusyId(u.id);
    try {
      await deleteUser(u.id);
      setUsers(prev => prev.filter(x => x.id !== u.id));
      await fetch(`/api/flash/set?msg=${encodeURIComponent("User deleted")}`, { method: "POST" });
    } finally {
      setBusyId(null);
    }
  }

  async function onSave(u, form) {
    setBusyId(u.id);
    try {
      const name = form.get("name").trim();
      const role = form.get("role");
      const updated = await updateUser(u.id, { name, role });
      setUsers(prev => prev.map(x => (x.id === u.id ? updated : x)));
      await fetch(`/api/flash/set?msg=${encodeURIComponent("User updated")}`, { method: "POST" });
    } finally {
      setBusyId(null);
    }
  }

  if (!users.length) {
    return <p className="text-sm text-gray-500">No users.</p>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Manage users</h1>

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-3 py-2 text-left">Name</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">Role</th>
              <th className="px-3 py-2 text-left">Verified</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="px-3 py-2">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onSave(u, new FormData(e.currentTarget));
                    }}
                    className="flex items-center gap-2"
                  >
                    <input
                      name="name"
                      defaultValue={u.name}
                      className="rounded border px-2 py-1 text-sm"
                    />
                    <button
                      className="rounded border px-2 py-1 text-xs"
                      disabled={busyId === u.id || isPending}
                    >
                      Save
                    </button>
                  </form>
                </td>
                <td className="px-3 py-2">{u.email}</td>
                <td className="px-3 py-2">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onSave(u, new FormData(e.currentTarget));
                    }}
                    className="flex items-center gap-2"
                  >
                    <select name="role" defaultValue={u.role} className="rounded border px-2 py-1 text-sm">
                      <option>tenant</option>
                      <option>owner</option>
                      <option>admin</option>
                    </select>
                    <button
                      className="rounded border px-2 py-1 text-xs"
                      disabled={busyId === u.id || isPending}
                    >
                      Update
                    </button>
                  </form>
                </td>
                <td className="px-3 py-2">
                  {u.verified ? (
                    <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-700">Verified</span>
                  ) : (
                    <button
                      onClick={() => onVerify(u)}
                      disabled={busyId === u.id}
                      className="rounded border px-2 py-1 text-xs"
                    >
                      Verify
                    </button>
                  )}
                </td>
                <td className="px-3 py-2 text-right">
                  <button
                    onClick={() => onDelete(u)}
                    disabled={busyId === u.id}
                    className="rounded border px-2 py-1 text-xs text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}