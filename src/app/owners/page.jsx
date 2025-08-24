// src/app/owners/page.jsx
import Link from "next/link";
import { getSessionServer } from "@/app/lib/auth";
import { fetchJSON, API_BASE } from "@/app/lib/api";
import AddPropertyClient from "@/components/owners/AddPropertyClient";
import EditPropertyButton from "@/components/owners/EditPropertyButton";
import OwnerDeleteButton from "@/components/owners/OwnerDeleteButton";

export const metadata = { title: "My Properties • Rentify" };
export const dynamic = "force-dynamic";

export default async function OwnersPage() {
  const session = await getSessionServer();
  if (!session || session.role !== "owner") {
    // middleware also guards, but this keeps SSR friendly
    return (
      <div className="card p-6">
        <p className="text-sm">
          You must be an owner to view this page.{" "}
          <Link className="underline" href="/login?next=/owners">
            Login
          </Link>
        </p>
      </div>
    );
  }

  const ownerId = session.id;

  // 1) Owner's properties
  const props = await fetchJSON(`/properties?ownerId=${encodeURIComponent(ownerId)}&_sort=datePosted&_order=desc`);

  // 2) Appointments for this owner's properties (join titles for display)
  const appts = await fetchJSON(`/appointments?ownerId=${encodeURIComponent(ownerId)}&_sort=date&_order=desc`);
  const byId = new Map();
  for (const p of props) byId.set(String(p.id), p);

  return (
    <div className="space-y-10">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Properties</h1>
        {/* Button that toggles the add form on the client */}
        <AddPropertyClient ownerId={String(ownerId)} />
      </div>

      {/* Grid of property cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {props.map((p) => (
          <article key={p.id} className="rounded-lg border bg-white overflow-hidden">
            {p.images?.[0] && (
              <img src={p.images[0]} alt={p.title} className="h-44 w-full object-cover" />
            )}
            <div className="p-4">
              <h3 className="font-medium leading-tight">{p.title}</h3>
              <p className="mt-1 text-xs text-gray-500">
                {p.city} • {p.type}
              </p>

              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm font-semibold">₹{p.price}/mo</p>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs ${
                    p.availability === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {p.availability || "Not Available"}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                {/* UPDATE opens edit form in a small overlay */}
                <EditPropertyButton property={p} />
                {/* DELETE calls json-server and refreshes */}
                <OwnerDeleteButton id={String(p.id)} />
              </div>
            </div>
          </article>
        ))}

        {!props.length && (
          <div className="col-span-full card p-6 text-sm text-gray-600">
            You don’t have any properties yet. Use “Add New Property” to create one.
          </div>
        )}
      </div>

      {/* Appointments for owner's properties */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Appointments on My Properties</h2>

        <div className="space-y-3">
          {appts.map((a) => {
            const prop = byId.get(String(a.propertyId));
            return (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-lg border bg-white px-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-sm">
                    <span className="font-medium">
                      {prop?.title ? prop.title : `Property #${a.propertyId}`}
                    </span>{" "}
                    • {a.date}
                  </div>
                  <div className="text-xs text-gray-600">
                    Tenant: {a.tenantName || a.tenantEmail || a.userId || "Unknown"}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 text-xs ${
                      a.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : a.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
              </div>
            );
          })}

          {!appts.length && (
            <div className="card p-6 text-sm text-gray-600">
              No appointments yet for your properties.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}