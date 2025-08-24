"use client";
import Image from "next/image";

export default function PropertyCard({ p }) {
  return (
    <div className="rounded-lg border bg-white overflow-hidden">
      <div className="relative h-44 w-full">
        <Image
          src={p.images?.[0] || "https://picsum.photos/seed/rentify/800/600"}
          alt={p.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{p.title}</h3>
        <p className="text-xs text-gray-600">
          {p.city} • {p.type}
        </p>
        <p className="mt-2 text-sm font-medium">₹{p.price}/mo</p>

        <div className="mt-2 flex items-center gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-xs ${
              p.availability === "Available"
                ? "bg-green-100 text-green-700"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {p.availability}
          </span>
        </div>

        <a
          href={`/properties/${p.id}`}
          className="mt-3 inline-flex items-center justify-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
        >
          View property
        </a>
      </div>
    </div>
  );
}