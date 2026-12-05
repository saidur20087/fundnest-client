"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, Eye, Search } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, Pagination, ConfirmModal, TableCard, TableSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

const TABS = ["", "pending", "approved", "rejected", "suspended"];

export default function ManageCampaignsPage() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useAsync(() => api("/admin/campaigns", { auth: true, query: { status, search, page } }), [status, search, page]);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(input.trim()); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const remove = async () => {
    setBusy(true);
    try {
      const r = await api(`/admin/campaigns/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success(r.refunded ? `Campaign deleted. ${r.refunded} supporter(s) refunded.` : "Campaign deleted");
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title="Manage campaigns" subtitle="Every campaign on the platform." />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist">
          {TABS.map((t) => (
            <button key={t || "all"} role="tab" aria-selected={status === t} onClick={() => { setStatus(t); setPage(1); }}
              className={`rounded-lg border px-3.5 py-1.5 text-xs font-bold capitalize transition ${status === t ? "border-brand bg-brand text-white" : "border-line bg-surface text-muted hover:text-ink"}`}>
              {t || "all"}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input !pl-10" placeholder="Search title or creator..." value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search campaigns" />
        </div>
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No campaigns here" /></div> : (
            <table className="tbl">
              <thead><tr><th>Campaign</th><th>Creator</th><th>Raised / Goal</th><th>Deadline</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.items.map((c) => (
                  <tr key={c._id}>
                    <td className="max-w-[240px]"><p className="truncate font-semibold">{c.title}</p><p className="text-xs text-muted">{c.category}</p></td>
                    <td>{c.creatorName}</td>
                    <td className="whitespace-nowrap"><b>{(c.amountRaised || 0).toLocaleString()}</b> <span className="text-muted">/ {c.fundingGoal.toLocaleString()}</span></td>
                    <td className="whitespace-nowrap text-muted">{formatDate(c.deadline)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-sm" aria-label={`View ${c.title}`}><Eye size={14} /></Link>
                        <button className="btn btn-danger btn-sm" onClick={() => setToDelete(c)}><Trash2 size={14} /> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy} title="Delete this campaign?" message={`"${toDelete?.title}" will be deleted and its supporters refunded.`} confirmText="Delete campaign" />
    </div>
  );
}
