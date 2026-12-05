"use client";

import { useState } from "react";
import Link from "next/link";
import { Users, UserRound, Coins, CreditCard, Check, X, Eye } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatCard, TableCard, TableSkeleton, EmptyState, ErrorBox, Skeleton, Pagination, Spinner } from "@/components/ui/kit";

export default function AdminHome() {
  const stats = useAsync(() => api("/admin/stats", { auth: true }), []);
  const [page, setPage] = useState(1);
  const list = useAsync(() => api("/admin/campaigns", { auth: true, query: { status: "pending", page, limit: 8 } }), [page]);
  const [busy, setBusy] = useState("");

  const decide = async (c, status) => {
    setBusy(c._id + status);
    try {
      await api(`/admin/campaigns/${c._id}/status`, { method: "PATCH", auth: true, body: { status } });
      notify.success(`Campaign ${status}`);
      list.reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <PageHeader title="Admin home" subtitle="Platform overview and pending approvals." />
      {stats.error ? <ErrorBox message={stats.error.message} onRetry={stats.reload} /> : stats.loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<Users size={22} />} label="Total supporters" value={stats.data.totalSupporters} tone="green" />
          <StatCard icon={<UserRound size={22} />} label="Total creators" value={stats.data.totalCreators} tone="amber" />
          <StatCard icon={<Coins size={22} />} label="Total available credits" value={stats.data.totalCredits.toLocaleString()} tone="blue" />
          <StatCard icon={<CreditCard size={22} />} label={`Payments processed ($${stats.data.totalPaymentAmount.toLocaleString()})`} value={stats.data.totalPayments} tone="rose" />
        </div>
      )}

      <h2 className="mb-4 mt-10 text-xl font-bold">Campaign approvals</h2>
      {list.error ? <ErrorBox message={list.error.message} onRetry={list.reload} /> : (
        <TableCard>
          {list.loading ? <TableSkeleton /> : !list.data.items.length ? (
            <div className="p-6"><EmptyState title="No campaigns waiting" text="New campaigns submitted by creators will appear here." /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Campaign</th><th>Creator</th><th>Category</th><th>Goal</th><th>Deadline</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {list.data.items.map((c) => (
                  <tr key={c._id}>
                    <td className="max-w-[240px] truncate font-semibold">{c.title}</td>
                    <td>{c.creatorName}</td>
                    <td>{c.category}</td>
                    <td className="font-bold">{c.fundingGoal.toLocaleString()}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(c.deadline)}</td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-2">
                        <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-sm" aria-label="View campaign"><Eye size={14} /></Link>
                        <button className="btn btn-primary btn-sm" disabled={!!busy} onClick={() => decide(c, "approved")}>
                          {busy === c._id + "approved" ? <Spinner size={13} className="text-white" /> : <Check size={14} />} Approve
                        </button>
                        <button className="btn btn-danger btn-sm" disabled={!!busy} onClick={() => decide(c, "rejected")}>
                          {busy === c._id + "rejected" ? <Spinner size={13} /> : <X size={14} />} Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      {list.data && <Pagination page={list.data.page} pages={list.data.pages} onChange={setPage} />}
    </div>
  );
}
