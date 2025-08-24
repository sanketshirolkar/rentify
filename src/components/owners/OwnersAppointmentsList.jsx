// src/components/owners/OwnersAppointmentsList.jsx
export default function OwnersAppointmentsList({ items }) {
  if (!items?.length) {
    return <p className="text-sm text-gray-500">No appointments yet.</p>;
  }

  return (
    <div className="grid gap-3">
      {items.map((a) => (
        <div key={a.id} className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm">
                <span className="text-gray-600">Property:</span>{" "}
                <span className="font-medium">#{a.propertyId}</span>
                {/* If you want title, hydrate via map on the page using a property lookup,
                   or extend the API route to join. We can enhance later. */}
              </div>
              <div className="text-sm">
                <span className="text-gray-600">Tenant:</span>{" "}
                <span>{a.userId}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm">{a.scheduledDate}</div>
              <div
                className={`mt-1 inline-block rounded px-2 py-0.5 text-xs ${
                  a.status === "confirmed"
                    ? "bg-green-100 text-green-700"
                    : a.status === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {a.status}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}