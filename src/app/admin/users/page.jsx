// src/app/admin/users/page.jsx
import AdminUsersClient from "./users.client";
import { fetchAllUsers } from "@/app/lib/api";

export const dynamic = "force-dynamic";
export const metadata = { title: "Manage users • Rentify" };

export default async function AdminUsersPage() {
  const users = await fetchAllUsers();
  return <AdminUsersClient initialUsers={users} />;
}