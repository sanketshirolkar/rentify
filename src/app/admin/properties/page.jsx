// src/app/admin/properties/page.jsx
import AdminPropertiesClient from "./properties.client";
import { fetchAllPropertiesAdmin } from "@/app/lib/api";

export const dynamic = "force-dynamic";
export const metadata = { title: "Manage properties • Rentify" };

export default async function AdminPropertiesPage() {
  const props = await fetchAllPropertiesAdmin();
  return <AdminPropertiesClient initialProperties={props} />;
}