"use client";

import { useState } from "react";
import Link from "next/link";
import { Ban, Trash2, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, TableCard, TableSkeleton, EmptyState, ErrorBox, ConfirmModal, Spinner } from "@/components/ui/kit";

export default function ReportsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/admin/reports", { auth: true }), []);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState("");

  const act = async (r, action) => {
    setBusy(r._id + action);
    try {
      await api(`/admin/reports/${r._id}`, { method: "PATCH", auth: true, body: { action } });
      notify.success({ suspend: "Campaign suspended", delete: "Campaign deleted and supporters refunded", dismiss: "Report dismissed" }[action]);
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <PageHeader title="Reports" subtitle="Campaigns that supporters flagged." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title="No open reports" text="Nothing needs your attention right now." /></div> : (
            <table className="tbl min-w-[860px]">
              <thead><tr><th>Reporter</th><th>Campaign</th><th>Reason</th><th>Date</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.map((r) => (
                  <tr key={r._id}>
                    <td className="font-semibold">{r.reporterName}</td>
                    <td className="max-w-[220px]"><Link href={`/campaigns/${r.campaignId}`} className="block truncate hover:text-brand">{r.campaignTitle}</Link></td>
                    <td className="max-w-[260px]"><p className="font-semibold">{r.reason}</p>{r.details && <p className="line-clamp-2 text-xs text-muted">{r.details}</p>}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(r.date)}</td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-2">
                        <button className="btn btn-ghost btn-sm" disabled={!!busy} onClick={() => act(r, "suspend")}>
                          {busy === r._id + "suspend" ? <Spinner size={13} /> : <Ban size={14} />} Suspend
                        </button>
                        <button className="btn btn-danger btn-sm" disabled={!!busy} onClick={() => setToDelete(r)}><Trash2 size={14} /> Delete</button>
                        <button className="btn btn-ghost btn-sm" disabled={!!busy} onClick={() => act(r, "dismiss")}>
                          {busy === r._id + "dismiss" ? <Spinner size={13} /> : <ShieldCheck size={14} />} Dismiss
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
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={() => act(toDelete, "delete")} loading={busy.endsWith("delete") && !!busy} title="Delete the reported campaign?" message={`"${toDelete?.campaignTitle}" will be deleted and every supporter gets their credits back.`} confirmText="Delete campaign" />
    </div>
  );
}
