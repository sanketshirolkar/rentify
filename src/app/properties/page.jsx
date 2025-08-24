import Link from "next/link";
import { fetchAllRecent, fetchAllTop } from "../lib/api";

export const metadata = { title: "Rentify — Properties" };
export const dynamic = "force-dynamic";

export default async function PropertiesPage({ searchParams }) {
  const isTop = String(searchParams?.highlight || "").toLowerCase() === "true";

  const title = isTop ? "Top properties" : "All recent properties";
  const items = isTop ? await fetchAllTop() : await fetchAllRecent();

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <div className="text-xs text-gray-500">{items.length} results</div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <article key={p.id} className="card overflow-hidden">
            {p.images?.[0] && (
              <img src={p.images[0]} alt={p.title} className="h-48 w-full object-cover" />
            )}
            <div className="p-4">
              <h3 className="font-medium leading-tight line-clamp-1">{p.title}</h3>
              <p className="mt-1 text-xs text-gray-500">
                {p.city} • {p.type}
              </p>
              <p className="mt-2 text-sm font-semibold">₹{p.price}/mo</p>
              <div className="mt-3 flex items-center justify-between">
                <span
                  className={`rounded-md px-2 py-0.5 text-xs ${
                    p.availability === "Available"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {p.availability}
                </span>
                <Link href={`/properties/${p.id}`} className="rounded-md border px-3 py-1 text-sm">
                  View property
                </Link>
              </div>
            </div>
          </article>
        ))}
        {!items?.length && <p className="text-sm text-gray-500">No properties to show.</p>}
      </div>
    </div>
  );
}