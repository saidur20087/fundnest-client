import Link from "next/link";
import { Heart } from "lucide-react";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="FundNest home">
      <span className="rounded-xl bg-accent p-2 text-accent-ink"><Heart size={18} strokeWidth={2.6} fill="currentColor" /></span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Fund<span className={light ? "text-accent" : "text-brand"}>Nest</span>
      </span>
    </Link>
  );
}
