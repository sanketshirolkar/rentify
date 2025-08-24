// src/app/appointments/new/page.jsx
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSessionServer } from "@/app/lib/auth";
import { fetchJSON } from "@/app/lib/api";
import BookingForm from "@/components/BookingForm";

export const dynamic = "force-dynamic";

export default async function NewAppointmentPage({ searchParams }) {
  const session = await getSessionServer();
  if (!session) redirect(`/login?next=/appointments/new${typeof searchParams === "object" ? "" : ""}`);

  const sp = await searchParams;
  const propertyId = sp?.propertyId;
  if (!propertyId) return notFound();

  let property;
  try {
    property = await fetchJSON(`/properties/${propertyId}`);
  } catch {
    return notFound();
  }

  return (
    <div className="space-y-4">
      <div className="card p-6">
        <h1 className="text-xl font-semibold mb-2">Book Appointment</h1>
        <p className="text-sm text-gray-600">Property: <span className="font-medium">{property.title}</span></p>
        <BookingForm
          propertyId={property.id}
          ownerId={property.ownerId}
          userId={session.id}
          propertyTitle={property.title}
        />
      </div>
    </div>
  );
}