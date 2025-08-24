import { redirect } from "next/navigation";
import { getSessionServer } from "../lib/auth";
import { fetchJSON } from "../lib/api";
import {
  AddPropertyPanel,
  PropertyActions,
  OwnerDecisionButtons,
} from "@/components/owners/AddPropertyForm";

export const metadata = { title: "Owner Dashboard • Rentify" };
export const dynamic = "force-dynamic";

export default async function OwnerDashboard() {
  const session = await getSessionServer();
  if (!session) redirect(`/login?next=/owners`);
  if (session.role !== "owner") redirect("/");

  const ownerId = session.id;

  // Fetch my properties & my appointments
  const [props, appts] = await Promise.all([
    fetchJSON(
      `/properties?ownerId=${ownerId}&_sort=datePosted&_order=desc`
    ),
    fetchJSON(
      `/appointments?ownerId=${ownerId}&_sort=timestamp&_order=desc`
    ),
  ]);

  // Map propertyId -> property (title lookup in appointments)
  const propById = new Map(props.map((p) => [String(p.id), p]));

  return (
    <div className="space-y-8">
      {/* Section: My Properties */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Properties</h1>
      </div>

      {/* Collapsible Add panel */}
      <AddPropertyPanel ownerId={ownerId} />

      {/* Properties Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {props.map((p) => (
          <article key={p.id} className="card p-4 flex gap-3">
            <img
              src={
                (p.images && p.images[0]) ||
                "https://picsum.photos/seed/rentify/320/200"
              }
              alt={p.title}
              className="h-24 w-32 object-cover rounded"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-medium leading-tight line-clamp-1">
                {p.title}
              </h3>
              <p className="text-xs text-gray-500">
                {p.city} • {p.type}
              </p>
              <p className="mt-1 text-sm font-semibold">₹{p.price}/mo</p>
              <div className="mt-1 flex items-center gap-2 text-[11px]">
                <span
                  className={`rounded px-2 py-0.5 ${
                    p.availability === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {p.availability}
                </span>
                {p.verified && (
                  <span className="rounded bg-blue-50 text-blue-700 px-2 py-0.5">
                    Verified
                  </span>
                )}
              </div>

              {/* Inline Update/Delete (client) */}
              <PropertyActions property={p} />
            </div>
          </article>
        ))}
        {!props.length && (
          <p className="text-sm text-gray-500">
            You have no properties yet.
          </p>
        )}
      </div>

      {/* Section: Appointments on my properties */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Appointments on my properties
          </h2>
          <div className="text-xs text-gray-500">{appts.length} total</div>
        </div>

        <div className="space-y-3">
          {appts.map((a) => {
            const p = propById.get(String(a.propertyId));
            return (
              <div
                key={a.id}
                className="card p-4 flex items-center justify-between"
              >
                <div className="min-w-0">
                  <div className="font-medium truncate">
                    {p?.title || `Property #${a.propertyId}`}
                  </div>
                  <div className="text-xs text-gray-500">
                    Tenant #{a.userId} • {a.scheduledDate} •{" "}
                    <span className="uppercase">{a.status}</span>
                  </div>
                </div>

                {/* Owner Confirm/Cancel (client) */}
                <OwnerDecisionButtons id={a.id} current={a.status} />
              </div>
            );
          })}
          {!appts.length && (
            <p className="text-sm text-gray-500">
              No appointment requests yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}