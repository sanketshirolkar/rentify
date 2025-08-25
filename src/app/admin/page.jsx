// src/app/admin/page.jsx
import {
  fetchAllUsers,
  fetchAllPropertiesAdmin,
  fetchAllAppointmentsAdmin,
} from "@/app/lib/api";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Dashboard • Rentify" };

export default async function AdminDashboardPage() {
  const [users, props, appts] = await Promise.all([
    fetchAllUsers(),
    fetchAllPropertiesAdmin(),
    fetchAllAppointmentsAdmin(),
  ]);

  const unverifiedProps = props.filter((p) => !p.verified).length;

  // ---- NEW (compact sections) ----
  // Prefer date fields if present; fall back to id desc.
  const recentUsers = [...users]
    .sort((a, b) => {
      const as = a.createdAt ? Date.parse(a.createdAt) : a.id ?? 0;
      const bs = b.createdAt ? Date.parse(b.createdAt) : b.id ?? 0;
      return bs - as;
    })
    .slice(0, 5);

  const recentProps = [...props]
    .sort((a, b) => {
      const as = a.datePosted ? Date.parse(a.datePosted) : a.id ?? 0;
      const bs = b.datePosted ? Date.parse(b.datePosted) : b.id ?? 0;
      return bs - as;
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      {/* KPI cards (unchanged) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-4">
          <div className="text-sm text-gray-500">Users</div>
          <div className="mt-1 text-2xl font-semibold">{users.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500">Properties (total)</div>
          <div className="mt-1 text-2xl font-semibold">{props.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500">Properties pending verify</div>
          <div className="mt-1 text-2xl font-semibold">{unverifiedProps}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500">Appointments</div>
          <div className="mt-1 text-2xl font-semibold">{appts.length}</div>
        </div>
      </div>

      {/* NEW: Recent activity (compact lists) */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Users */}
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent users</h2>
            <a href="/admin/users" className="text-sm text-blue-600 hover:underline">
              Manage users
            </a>
          </div>
          <ul className="divide-y">
            {recentUsers.map((u) => (
              <li key={u.id} className="py-2 flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium">{u.name || u.email}</div>
                  <div className="text-gray-500">
                    {u.email} • <span className="uppercase">{u.role}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {u.createdAt
                    ? new Date(u.createdAt).toLocaleDateString()
                    : `#${u.id}`}
                </span>
              </li>
            ))}
            {!recentUsers.length && (
              <li className="py-2 text-sm text-gray-500">No users found.</li>
            )}
          </ul>
        </div>

        {/* Recent Properties */}
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent properties</h2>
            <a href="/admin/properties" className="text-sm text-blue-600 hover:underline">
              Manage properties
            </a>
          </div>
          <ul className="divide-y">
            {recentProps.map((p) => (
              <li key={p.id} className="py-2 flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium">{p.title}</div>
                  <div className="text-gray-500">
                    {p.city} • {p.type} •{" "}
                    {p.verified ? (
                      <span className="text-green-600">verified</span>
                    ) : (
                      <span className="text-yellow-600">pending</span>
                    )}
                  </div>
                </div>
                <span className="text-xs text-gray-500">
                  {p.datePosted
                    ? new Date(p.datePosted).toLocaleDateString()
                    : `#${p.id}`}
                </span>
              </li>
            ))}
            {!recentProps.length && (
              <li className="py-2 text-sm text-gray-500">No properties found.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}