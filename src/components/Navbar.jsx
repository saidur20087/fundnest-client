"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Coins, LogOut, Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Logo from "@/components/Logo";
import { Avatar } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { DEVELOPER_URL } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, credits, loading, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Explore Campaigns", href: "/campaigns" },
    ...(user ? [{ name: "Dashboard", href: "/dashboard" }] : []),
  ];
  const active = (href) => pathname === href || (href !== "/" && pathname.startsWith(href));

  const handleLogout = () => {
    logout();
    setOpen(false);
    notify.success("Logged out successfully");
    router.push("/");
  };

  const linkCls = (href) =>
    `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${active(href) ? "bg-[#e3f3ec] text-brand" : "text-muted hover:text-ink"}`;

  const developer = (
    <a href={DEVELOPER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
      <FaGithub size={15} /> Join as Developer
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((l) => <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.name}</Link>)}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {loading ? null : user ? (
            <>
              <span className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-sm font-bold" title="Available credits">
                <Coins size={16} className="text-[#b97a00]" /> {credits.toLocaleString()}
                <span className="hidden text-xs font-semibold text-muted lg:inline">credits</span>
              </span>
              <Link href="/dashboard" className="flex items-center gap-2" aria-label="My dashboard">
                <Avatar src={user.photo} name={user.name} size={36} />
                <span className="hidden max-w-28 truncate text-sm font-semibold lg:block">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="btn btn-danger btn-sm"><LogOut size={14} /> Logout</button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link href="/auth/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
          {developer}
        </div>

        <button className="rounded-xl border border-line bg-surface p-2.5 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkCls(l.href)}>{l.name}</Link>)}
          </div>
          {user && (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
              <Avatar src={user.photo} name={user.name} size={36} />
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{user.name}</p><p className="text-xs text-muted">{credits.toLocaleString()} credits</p></div>
            </div>
          )}
          <div className="mt-4 flex flex-col gap-2">
            {loading ? null : user ? (
              <button onClick={handleLogout} className="btn btn-danger"><LogOut size={15} /> Logout</button>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setOpen(false)} className="btn btn-ghost">Login</Link>
                <Link href="/auth/register" onClick={() => setOpen(false)} className="btn btn-primary">Register</Link>
              </>
            )}
            <a href={DEVELOPER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><FaGithub size={15} /> Join as Developer</a>
          </div>
        </div>
      )}
    </header>
  );
}
