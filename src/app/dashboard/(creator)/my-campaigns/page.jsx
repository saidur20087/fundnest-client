"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, Eye, Plus } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, TableCard, TableSkeleton, EmptyState, ErrorBox, ConfirmModal, Modal, Spinner } from "@/components/ui/kit";

function EditModal({ campaign, onClose, onSaved }) {
  const [f, setF] = useState({ title: campaign.title, story: campaign.story, rewardInfo: campaign.rewardInfo });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api(`/campaigns/${campaign._id}`, { method: "PUT", auth: true, body: f });
      notify.success("Campaign updated");
      onSaved();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <div><label className="label" htmlFor="et">Title</label><input id="et" className="input" required minLength={5} maxLength={120} value={f.title} onChange={set("title")} /></div>
      <div><label className="label" htmlFor="es">Story</label><textarea id="es" className="input min-h-36" required minLength={30} maxLength={6000} value={f.story} onChange={set("story")} /></div>
      <div><label className="label" htmlFor="er">Reward info</label><textarea id="er" className="input min-h-20" required minLength={3} maxLength={600} value={f.rewardInfo} onChange={set("rewardInfo")} /></div>
      <div className="flex justify-end gap-2">
        <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={busy}>{busy && <Spinner size={14} className="text-white" />} Save changes</button>
      </div>
    </form>
  );
}

export default function MyCampaignsPage() {
  const { refresh } = useAuth();
  const { data, loading, error, reload } = useAsync(() => api("/campaigns/mine", { auth: true }), []);
  const [editing, setEditing] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const remove = async () => {
    setDeleting(true);
    try {
      const r = await api(`/campaigns/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success(r.refunded ? `Campaign deleted. ${r.refunded} supporter(s) were refunded.` : "Campaign deleted");
      setToDelete(null);
      reload();
      refresh(); // raised credits may have changed
    } catch (err) {
      notify.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader title="My campaigns" subtitle="Newest deadlines first." action={<Link href="/dashboard/add-campaign" className="btn btn-primary"><Plus size={16} /> New campaign</Link>} />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? (
            <div className="p-6"><EmptyState title="You have no campaigns yet" action={<Link href="/dashboard/add-campaign" className="btn btn-primary">Create your first campaign</Link>} /></div>
          ) : (
            <table className="tbl">
              <thead><tr><th>Campaign</th><th>Raised / Goal</th><th>Deadline</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
              <tbody>
                {data.map((c) => (
                  <tr key={c._id}>
                    <td className="max-w-[260px]"><p className="truncate font-semibold">{c.title}</p><p className="text-xs text-muted">{c.category}</p></td>
                    <td className="whitespace-nowrap"><b>{(c.amountRaised || 0).toLocaleString()}</b> <span className="text-muted">/ {c.fundingGoal.toLocaleString()}</span></td>
                    <td className="whitespace-nowrap text-muted">{formatDate(c.deadline)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <Link href={`/campaigns/${c._id}`} className="btn btn-ghost btn-sm" aria-label={`View ${c.title}`}><Eye size={14} /></Link>
                        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(c)}><Pencil size={14} /> Update</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setToDelete(c)} aria-label={`Delete ${c.title}`}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Update campaign" wide>
        {editing && <EditModal key={editing._id} campaign={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); reload(); }} />}
      </Modal>
      <ConfirmModal
        open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={deleting}
        title="Delete this campaign?"
        message={`"${toDelete?.title}" will be removed and every supporter gets their credits back.`}
        confirmText="Delete campaign"
      />
    </div>
  );
}
