"use client";

import { HandCoins, Hourglass, Coins } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatCard, StatusBadge, TableCard, TableSkeleton, EmptyState, ErrorBox, Skeleton } from "@/components/ui/kit";

export default function SupporterHome() {
  const stats = useAsync(() => api("/stats/supporter", { auth: true }), []);
  const list = useAsync(() => api("/contributions/approved", { auth: true }), []);

  return (
    <div>
      <PageHeader title="Supporter home" subtitle="Your giving at a glance." />
      {stats.error ? <ErrorBox message={stats.error.message} onRetry={stats.reload} /> : stats.loading ? (
        <div className="grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard icon={<HandCoins size={22} />} label="Total contributions made" value={stats.data.totalContributions} tone="green" />
          <StatCard icon={<Hourglass size={22} />} label="Pending contributions" value={stats.data.pendingContributions} tone="amber" />
          <StatCard icon={<Coins size={22} />} label="Total amount contributed" value={`${stats.data.totalContributed.toLocaleString()} credits`} tone="blue" />
        </div>
      )}

      <h2 className="mb-4 mt-10 text-xl font-bold">Approved contributions</h2>
      {list.error ? <ErrorBox message={list.error.message} onRetry={list.reload} /> : (
        <TableCard>
          {list.loading ? <TableSkeleton /> : !list.data.length ? (
            <div className="p-6"><EmptyState title="No approved contributions yet" text="Once a creator approves a contribution it shows up here." /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Campaign</th><th>Amount</th><th>Creator</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {list.data.map((c) => (
                  <tr key={c._id}>
                    <td className="max-w-[260px] truncate font-semibold">{c.campaignTitle}</td>
                    <td className="font-bold">{c.amount.toLocaleString()} credits</td>
                    <td>{c.creatorName}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(c.date)}</td>
                    <td><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
    </div>
  );
}
