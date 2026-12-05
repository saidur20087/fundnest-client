"use client";

import { useState } from "react";
import { FileText, Rocket, Coins, Check, X, Eye } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { formatDateTime } from "@/lib/utils";
import { PageHeader, StatCard, TableCard, TableSkeleton, EmptyState, ErrorBox, Skeleton, Modal, Avatar, Spinner } from "@/components/ui/kit";

export default function CreatorHome() {
  const { refresh } = useAuth();
  const stats = useAsync(() => api("/stats/creator", { auth: true }), []);
  const review = useAsync(() => api("/contributions/review", { auth: true }), []);
  const [viewing, setViewing] = useState(null);
  const [busy, setBusy] = useState("");

  const act = async (ct, action) => {
    setBusy(ct._id + action);
    try {
      await api(`/contributions/${ct._id}/${action}`, { method: "PATCH", auth: true });
      notify.success(action === "approve" ? "Contribution approved" : "Contribution rejected and credits refunded");
      setViewing(null);
      review.reload();
      stats.reload();
      refresh(); // raised credits changed
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div>
      <PageHeader title="Creator home" subtitle="How your campaigns are doing." />
      {stats.error ? <ErrorBox message={stats.error.message} onRetry={stats.reload} /> : stats.loading ? (
        <div className="grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24" />)}</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard icon={<FileText size={22} />} label="Total campaigns" value={stats.data.totalCampaigns} tone="green" />
          <StatCard icon={<Rocket size={22} />} label="Active campaigns" value={stats.data.activeCampaigns} tone="amber" />
          <StatCard icon={<Coins size={22} />} label="Total amount raised" value={`${stats.data.totalRaised.toLocaleString()} credits`} tone="blue" />
        </div>
      )}

      <h2 className="mb-4 mt-10 text-xl font-bold">Contributions to review</h2>
      {review.error ? <ErrorBox message={review.error.message} onRetry={review.reload} /> : (
        <TableCard>
          {review.loading ? <TableSkeleton /> : !review.data.length ? (
            <div className="p-6"><EmptyState title="Nothing to review" text="New contributions to your campaigns will appear here." /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Supporter</th><th>Campaign</th><th>Amount</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {review.data.map((ct) => (
                  <tr key={ct._id}>
                    <td><div className="flex items-center gap-2.5"><Avatar src={ct.supporterPhoto} name={ct.supporterName} size={30} /><span className="font-semibold">{ct.supporterName}</span></div></td>
                    <td className="max-w-[240px] truncate">{ct.campaignTitle}</td>
                    <td className="font-bold">{ct.amount.toLocaleString()} credits</td>
                    <td>
                      <div className="flex flex-wrap justify-end gap-2">
                        <button className="btn btn-ghost btn-sm" onClick={() => setViewing(ct)}><Eye size={14} /> View</button>
                        <button className="btn btn-primary btn-sm" disabled={!!busy} onClick={() => act(ct, "approve")}>
                          {busy === ct._id + "approve" ? <Spinner size={13} className="text-white" /> : <Check size={14} />} Approve
                        </button>
                        <button className="btn btn-danger btn-sm" disabled={!!busy} onClick={() => act(ct, "reject")}>
                          {busy === ct._id + "reject" ? <Spinner size={13} /> : <X size={14} />} Reject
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

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Contribution details">
        {viewing && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar src={viewing.supporterPhoto} name={viewing.supporterName} size={48} />
              <div><p className="font-bold">{viewing.supporterName}</p><p className="text-xs text-muted">{viewing.supporterEmail}</p></div>
            </div>
            <dl className="divide-y divide-line rounded-xl border border-line text-sm">
              {[
                ["Campaign", viewing.campaignTitle],
                ["Amount", `${viewing.amount.toLocaleString()} credits`],
                ["Sent on", formatDateTime(viewing.date)],
                ["Reward promised", viewing.rewardInfo],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
              ))}
            </dl>
            <div className="flex justify-end gap-2">
              <button className="btn btn-danger" disabled={!!busy} onClick={() => act(viewing, "reject")}>Reject</button>
              <button className="btn btn-primary" disabled={!!busy} onClick={() => act(viewing, "approve")}>Approve</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
