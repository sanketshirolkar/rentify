// src/app/admin/appointments/page.jsx
import { fetchAllAppointmentsAdmin, fetchAllPropertiesAdmin, fetchAllUsers } from "@/app/lib/api";

export const dynamic = "force-dynamic";
export const metadata = { title: "All appointments • Rentify" };

export default async function AdminAppointmentsPage() {
  const [appts, props, users] = await Promise.all([
    fetchAllAppointmentsAdmin(),
    fetchAllPropertiesAdmin(),
    fetchAllUsers(),
  ]);

  const propById = new Map(props.map(p => [String(p.id), p]));
  const userById = new Map(users.map(u => [String(u.id), u]));

  if (!appts.length) return <p className="text-sm text-gray-500">No appointments.</p>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">All appointments</h1>

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-3 py-2 text-left">Property</th>
              <th className="px-3 py-2 text-left">Tenant</th>
              <th className="px-3 py-2 text-left">Owner</th>
              <th className="px-3 py-2 text-left">Date</th>
              <th className="px-3 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {appts.map(a => {
              const prop = propById.get(String(a.propertyId));
              const tenant = userById.get(String(a.userId));
              const owner = userById.get(String(a.ownerId));
              return (
                <tr key={a.id} className="border-t">
                  <td className="px-3 py-2">{prop ? prop.title : `#${a.propertyId}`}</td>
                  <td className="px-3 py-2">{tenant ? `${tenant.name} (${tenant.email})` : a.userId}</td>
                  <td className="px-3 py-2">{owner ? `${owner.name} (${owner.email})` : a.ownerId}</td>
                  <td className="px-3 py-2">{a.scheduledDate}</td>
                  <td className="px-3 py-2">{a.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}