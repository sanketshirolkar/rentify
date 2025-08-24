export const metadata = { title: "Admin • Rentify" };

export default function AdminHome() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <p className="text-sm text-gray-600">Manage users, properties, and appointments.</p>
      <ul className="list-disc pl-5 text-sm">
        <li><a href="/admin/users" className="underline">Users</a></li>
        <li><a href="/admin/properties" className="underline">Properties</a></li>
        <li><a href="/admin/appointments" className="underline">Appointments</a></li>
      </ul>
    </div>
  );
}