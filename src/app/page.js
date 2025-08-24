import Link from "next/link";
import { fetchRecent4, fetchAllTop } from "../app/lib/api";

export const metadata = {
  title: "Rentify — Home",
  description: "Recent and top rental properties",
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [recent, top] = await Promise.all([fetchRecent4(), fetchAllTop()]);

  return (
    <div className="space-y-12">
      {/* Recent (4 only) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Recent properties</h2>
          <Link href="/properties" className="text-sm text-blue-600 hover:underline">
            See all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((p) => (
            <article key={p.id} className="card overflow-hidden">
              {p.images?.[0] && (
                <img src={p.images[0]} alt={p.title} className="h-44 w-full object-cover" />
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
          {!recent?.length && <p className="text-sm text-gray-500">No recent properties.</p>}
        </div>
      </section>

      {/* Top (ALL featured) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Top properties</h2>
          <Link
            href="/properties?highlight=true"
            className="text-sm text-blue-600 hover:underline"
          >
            See all
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {top.map((p) => (
            <article key={p.id} className="card overflow-hidden">
              {p.images?.[0] && (
                <img src={p.images[0]} alt={p.title} className="h-44 w-full object-cover" />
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
          {!top?.length && <p className="text-sm text-gray-500">No top properties.</p>}
        </div>
      </section>
    </div>
  );
}