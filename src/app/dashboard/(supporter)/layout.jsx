"use client";

import RequireAuth from "@/components/RequireAuth";

export default function SupporterLayout({ children }) {
  return <RequireAuth roles={["supporter"]}>{children}</RequireAuth>;
}
