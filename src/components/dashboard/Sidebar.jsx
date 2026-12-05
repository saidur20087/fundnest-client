"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Search, HandCoins, Coins, Receipt, CirclePlus, FileText, Wallet,
  Users, Target, Banknote, Flag,
} from "lucide-react";
import Logo from "@/components/Logo";

const NAV = {
  supporter: [
    { name: "Home", href: "/dashboard", icon: LayoutDashboard },
    { name: "Explore Campaigns", href: "/dashboard/explore", icon: Search },
    { name: "My Contributions", href: "/dashboard/my-contributions", icon: HandCoins },
    { name: "Purchase Credit", href: "/dashboard/purchase-credit", icon: Coins },
    { name: "Payment History", href: "/dashboard/payment-history", icon: Receipt },
  ],
  creator: [
    { name: "Home", href: "/dashboard", icon: LayoutDashboard },
    { name: "Add New Campaign", href: "/dashboard/add-campaign", icon: CirclePlus },
    { name: "My Campaigns", href: "/dashboard/my-campaigns", icon: FileText },
    { name: "Withdrawals", href: "/dashboard/withdrawals", icon: Wallet },
    { name: "Payment History", href: "/dashboard/payment-history", icon: Receipt },
  ],
  admin: [
    { name: "Home", href: "/dashboard", icon: LayoutDashboard },
    { name: "Manage Users", href: "/dashboard/manage-users", icon: Users },
    { name: "Manage Campaigns", href: "/dashboard/manage-campaigns", icon: Target },
    { name: "Withdrawal Requests", href: "/dashboard/withdrawal-requests", icon: Banknote },
    { name: "Reports", href: "/dashboard/reports", icon: Flag },
  ],
};

export default function Sidebar({ role, onNavigate }) {
  const pathname = usePathname();
  const items = NAV[role] || [];
  const active = (href) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));

  return (
    <div className="flex h-full flex-col gap-8 p-5">
      <Logo />
      <nav aria-label="Dashboard" className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active(item.href) ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
              active(item.href) ? "bg-brand text-white shadow-md shadow-brand/20" : "text-muted hover:bg-surface-2 hover:text-ink"
            }`}
          >
            <item.icon size={18} /> {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
