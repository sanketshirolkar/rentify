// // src/app/recent/page.jsx
// import PropertyCard from "../../../components/PropertyCard";
// import { fetchAllRecent } from "../../lib/api";

// export const metadata = { title: "Recent properties • Rentify" };

// export default async function RecentPage() {
//   const items = await fetchAllRecent();

//   return (
//     <div className="space-y-6">
//       <div className="flex items-baseline justify-between">
//         <h1 className="text-2xl font-semibold">Recent properties</h1>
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