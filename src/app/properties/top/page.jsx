// // src/app/properties/page.jsx
// import PropertyCard from "../../../components/PropertyCard";
// import { fetchAllTop } from "../../lib/api";
// import { redirect } from "next/navigation";

// export const metadata = { title: "Top properties • Rentify" };

// export default async function PropertiesPage({ searchParams }) {
//   // Next 15: searchParams is async in RSC
//   const params = await searchParams;
//   const isTop =
//     String(params?.highlight ?? "").trim().toLowerCase() === "true";

//   if (!isTop) {
//     redirect("/"); // keep this route dedicated to highlight=true
//   }

//   const items = await fetchAllTop();

//   return (
//     <div className="space-y-6">
//       <div className="flex items-baseline justify-between">
//         <h1 className="text-2xl font-semibold">Top properties</h1>
//         <a href="/" className="text-sm text-blue-600 hover:underline">See all</a>
//       </div>

//       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//         {items.map((p) => (
//           <PropertyCard key={p.id} property={p} />
//         ))}
//       </div>
//     </div>
//   );
// }