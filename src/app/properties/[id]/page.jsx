// src/app/properties/[id]/page.jsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchJSON } from "../../lib/api";

export const dynamic = "force-dynamic";

// Optional SEO – safe even if the id isn't found
export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const p = await fetchJSON(`/properties/${id}`);
    return {
      title: `${p.title} • Rentify`,
      description: p.description || "Property details on Rentify",
    };
  } catch {
    return { title: "Property • Rentify" };
  }
}

export default async function PropertyDetailsPage({ params }) {
  // Next 15: params can be a promise in RSC
  const { id } = await params;

  // 1) Fetch property; 404 page if it truly doesn't exist
  let property;
  try {
    property = await fetchJSON(`/properties/${id}`);
  } catch {
    return notFound();
  }

  // 2) Fetch owner (best‑effort)
  let owner = null;
  try {
    owner = await fetchJSON(`/users/${property.ownerId}`);
  } catch {
    /* ignore – we can render without owner */
  }

  return (
    <div className="space-y-8">
      {/* Images */}
      {Array.isArray(property.images) && property.images.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {property.images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${property.title} ${i + 1}`}
              className="rounded-lg w-full h-64 object-cover"
            />
          ))}
        </div>
      ) : null}

      {/* Main Info */}
      <div className="space-y-3">
        <h1 className="text-2xl font-semibold">{property.title}</h1>
        {property.description ? (
          <p className="text-gray-700">{property.description}</p>
        ) : null}
        <p className="text-sm text-gray-500">
          {property.city} • {property.type}
        </p>
        <p className="text-lg font-bold">₹{property.price}/mo</p>
        <span
          className={`inline-block rounded-md px-3 py-1 text-sm ${
            property.availability === "Available"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {property.availability}
        </span>
      </div>

      {/* Owner (if present) */}
      {owner && (
        <div className="rounded-md border p-4 bg-gray-50">
          <h2 className="text-lg font-semibold mb-2">Owner Information</h2>
          <p className="text-sm">Name: {owner.name}</p>
          <p className="text-sm">Email: {owner.email}</p>
          <p className="text-sm">Phone: {owner.phone}</p>
        </div>
      )}

      {/* CTAs */}
      <div className="flex items-center gap-3">
        <Link
          href={`/appointments/new?propertyId=${property.id}`}
          className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Book Appointment
        </Link>
        <Link href="/properties" className="text-sm text-blue-600 hover:underline">
          ← Back to listings
        </Link>
      </div>
    </div>
  );
}