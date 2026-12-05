"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, Pagination, TableCard, TableSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

export default function MyContributionsPage() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(() => api("/contributions/mine", { auth: true, query: { page, limit: 8 } }), [page]);

  return (
    <div>
      <PageHeader title="My contributions" subtitle="Every contribution you made and what happened to it." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? (
            <div className="p-6"><EmptyState title="You have not contributed yet" action={<Link href="/dashboard/explore" className="btn btn-primary">Explore campaigns</Link>} /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Campaign</th><th>Creator</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {data.items.map((c) => (
                  <tr key={c._id}>
                    <td className="max-w-[260px] truncate font-semibold"><Link href={`/campaigns/${c.campaignId}`} className="hover:text-brand">{c.campaignTitle}</Link></td>
                    <td>{c.creatorName}</td>
                    <td className="font-bold">{c.amount.toLocaleString()} credits</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(c.date)}</td>
                    <td><StatusBadge status={c.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
    </div>
  );
}
