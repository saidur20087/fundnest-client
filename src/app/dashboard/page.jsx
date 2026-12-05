"use client";

import { useAuth } from "@/providers/AuthProvider";
import SupporterHome from "@/components/dashboard/SupporterHome";
import CreatorHome from "@/components/dashboard/CreatorHome";
import AdminHome from "@/components/dashboard/AdminHome";

export default function DashboardHome() {
  const { role } = useAuth();
  if (role === "creator") return <CreatorHome />;
  if (role === "admin") return <AdminHome />;
  return <SupporterHome />;
}
