"use client";

import RequireAuth from "@/components/RequireAuth";

export default function CreatorLayout({ children }) {
  return <RequireAuth roles={["creator"]}>{children}</RequireAuth>;
}
