"use client";

import { useState } from "react";
import Link from "next/link";
import { Coins, Menu, X, LogOut } from "lucide-react";
import RequireAuth from "@/components/RequireAuth";
import Sidebar from "@/components/dashboard/Sidebar";
import NotificationBell from "@/components/NotificationBell";
import Footer from "@/components/Footer";
import { Avatar } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { notify } from "@/lib/notify";

function Shell({ children }) {
  const { user, role, credits, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    notify.success("Logged out successfully");
    router.push("/");
  };

  return (
    <div className="flex min-h-screen">
      {/* desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 overflow-y-auto border-r border-line bg-surface lg:block">
        <Sidebar role={role} />
      </aside>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-surface shadow-2xl">
            <button className="absolute right-3 top-3 rounded-lg p-1.5 text-muted hover:bg-surface-2" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button>
            <Sidebar role={role} onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* header: credits | image, role | name, notification */}
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 py-3 backdrop-blur sm:px-6">
          <button className="btn btn-ghost btn-sm lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={16} /> Menu</button>
          <span className="hidden text-sm font-semibold text-muted lg:block">Dashboard</span>

          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <span className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-bold" title="Available credits">
              <Coins size={16} className="text-[#b97a00]" /> {credits.toLocaleString()}
              <span className="hidden text-xs font-semibold text-muted sm:inline">available credits</span>
            </span>
            <NotificationBell />
            <Link href="/dashboard" className="flex items-center gap-3 rounded-xl border border-line bg-surface py-1.5 pl-1.5 pr-3" aria-label="My account">
              <Avatar src={user?.photo} name={user?.name} size={34} />
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-[11px] font-extrabold uppercase tracking-wider text-brand">{role}</span>
                <span className="block max-w-32 truncate text-sm font-bold">{user?.name}</span>
              </span>
            </Link>
            <button onClick={handleLogout} className="btn btn-danger btn-sm" aria-label="Logout"><LogOut size={14} /><span className="hidden sm:inline">Logout</span></button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <Footer />
      </div>
    </div>
  );
}

// RequireAuth wraps the WHOLE dashboard: reloading any /dashboard/* page stays on that page
export default function DashboardLayout({ children }) {
  return (
    <RequireAuth>
      <Shell>{children}</Shell>
    </RequireAuth>
  );
}
