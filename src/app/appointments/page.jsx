// src/app/appointments/page.jsx
import { getSessionServer } from "../lib/auth";
import { fetchJSON } from "../lib/api";
import CancelButton from "../../components/CancelAppointmentButton";

export const metadata = { title: "My Appointments • Rentify" };
export const dynamic = "force-dynamic";

export default async function AppointmentsPage() {
  const session = await getSessionServer(); // middleware already guards; this is just for id
  const userId = session?.id;

  // Fetch my appointments
  const appts = await fetchJSON(`/appointments?userId=${userId}`);
  // Fetch properties once to map titles
  const properties = await fetchJSON(`/properties`);
  const byId = new Map(properties.map((p) => [p.id, p]));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">My Appointments</h1>

      {!appts.length && (
        <p className="text-sm text-gray-600">No appointments yet.</p>
      )}

      <div className="space-y-4">
        {appts.map((a) => {
          const prop = byId.get(a.propertyId);
          return (
            <div
              key={a.id}
              className="flex items-center justify-between rounded-lg border bg-white px-4 py-3"
            >
              <div className="min-w-0">
                <div className="font-medium truncate">
                  {prop ? prop.title : `Property #${a.propertyId}`}
                </div>
                <div className="text-xs text-gray-600">
                  Status: {a.status} • Date: {a.scheduledDate}
                </div>
              </div>

              {a.status !== "cancelled" ? (
                <CancelButton id={a.id} />
              ) : (
                <span className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600">
                  Cancelled
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}