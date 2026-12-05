"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDateTime } from "@/lib/utils";

/** Floating pop-up. Click the bell to open it, click anywhere on the page to hide it. */
export default function NotificationBell() {
  const { data, reload } = useAsync(() => api("/notifications", { auth: true }), []);
  const [open, setOpen] = useState(false);

  // pick up new notifications every 30 seconds
  useEffect(() => {
    const t = setInterval(reload, 30000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // any click anywhere hides the pop-up
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  const toggle = (e) => {
    e.stopPropagation(); // so the same click does not instantly close it again
    const next = !open;
    setOpen(next);
    if (next && data?.unread > 0) {
      api("/notifications/read", { method: "POST", auth: true }).then(() => setTimeout(reload, 400)).catch(() => {});
    }
  };

  const unread = data?.unread || 0;
  return (
    <div className="relative">
      <button onClick={toggle} className="relative rounded-xl border border-line bg-surface p-2.5 hover:bg-surface-2" aria-label={`Notifications${unread ? `, ${unread} new` : ""}`} aria-expanded={open}>
        <Bell size={18} />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="card absolute right-0 z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden shadow-2xl">
          <div className="border-b border-line px-4 py-3 text-sm font-bold">Notifications</div>
          <ul className="max-h-96 overflow-y-auto">
            {!data?.items?.length ? (
              <li className="px-4 py-8 text-center text-sm text-muted">No notifications yet</li>
            ) : (
              data.items.map((n) => (
                <li key={n._id} className="border-b border-line last:border-0">
                  <Link href={n.actionRoute || "/dashboard"} className={`block px-4 py-3 text-sm hover:bg-surface-2 ${n.read ? "" : "bg-[#f1f8f4]"}`}>
                    <p className="leading-snug">{n.message}</p>
                    <p className="mt-1 text-xs text-muted">{formatDateTime(n.time)}</p>
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
