"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Coins, Flag, Gift, Target, Users } from "lucide-react";
import ReportModal from "@/components/ReportModal";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { daysLeft, formatDate, loginUrl, percent } from "@/lib/utils";
import { Avatar, CampaignImage, PageLoader, ProgressBar, ErrorBox, Spinner, StatusBadge } from "@/components/ui/kit";

export default function CampaignDetailsPage() {
  const { id } = useParams();
  return <Details key={id} id={id} />;
}

function Details({ id }) {
  const { user, role, credits, refresh, loading: authLoading } = useAuth();
  const { data: c, loading, error, reload } = useAsync(() => api(`/campaigns/${id}`, { auth: !!user }), [id, user?.email ?? ""]);
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  if (loading || authLoading) return <PageLoader label="Loading campaign..." />;
  if (error) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <ErrorBox message={error.status === 404 ? "This campaign does not exist or is not available." : error.message} />
        <div className="mt-4 text-center"><Link href="/campaigns" className="btn btn-ghost">Back to campaigns</Link></div>
      </div>
    );
  }

  const left = daysLeft(c.deadline);
  const ended = new Date(c.deadline) <= new Date();
  const open = c.status === "approved" && !ended;

  const contribute = async (e) => {
    e.preventDefault();
    const value = Number(amount);
    if (!Number.isInteger(value) || value < 1) return notify.error("Enter a whole number of credits");
    if (value < c.minContribution) return notify.error(`The minimum contribution is ${c.minContribution} credits`);
    if (value > credits) return notify.error("You do not have enough credits. Please purchase more.");
    setBusy(true);
    try {
      await api("/contributions", { method: "POST", auth: true, body: { campaignId: id, amount: value } });
      notify.success("Contribution sent. The creator will review it.");
      setAmount("");
      refresh(); // credits were taken
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  let form;
  if (!open) {
    form = <p className="rounded-xl bg-surface-2 p-4 text-sm text-muted">{c.status !== "approved" ? "This campaign is not open for contributions." : "This campaign has ended."}</p>;
  } else if (!user) {
    form = <Link href={loginUrl(`/campaigns/${id}`)} className="btn btn-primary w-full">Login to contribute</Link>;
  } else if (role !== "supporter") {
    form = <p className="rounded-xl bg-surface-2 p-4 text-sm text-muted">Only Supporter accounts can contribute to campaigns.</p>;
  } else {
    form = (
      <form onSubmit={contribute} className="space-y-3">
        <div>
          <label htmlFor="amount" className="label">Contribution amount (credits)</label>
          <input id="amount" type="number" min={c.minContribution} step="1" required className="input" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={`Minimum ${c.minContribution}`} />
          <p className="mt-1.5 flex items-center gap-1 text-xs text-muted"><Coins size={13} /> You have {credits.toLocaleString()} credits</p>
        </div>
        <button type="submit" className="btn btn-accent w-full py-3" disabled={busy}>{busy && <Spinner size={16} />} Contribute</button>
        {credits < c.minContribution && <Link href="/dashboard/purchase-credit" className="block text-center text-xs font-bold text-brand hover:underline">Need more credits? Purchase credits</Link>}
      </form>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link href="/campaigns" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-brand"><ArrowLeft size={16} /> All campaigns</Link>

      {c.status !== "approved" && (
        <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#f1d9a0] bg-[#fdf0d5] p-4 text-sm font-semibold text-[#8a5a00]">
          This campaign is <StatusBadge status={c.status} /> and only visible to its creator and admins.
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="card overflow-hidden">
            <CampaignImage src={c.imageUrl} category={c.category} title={c.title} className="h-72 sm:h-96" />
            <div className="p-6 sm:p-8">
              <span className="badge bg-[#e3f3ec] text-brand">{c.category}</span>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{c.title}</h1>
              <div className="mt-4 flex items-center gap-3">
                <Avatar src={c.creatorPhoto} name={c.creatorName} size={40} />
                <p className="text-sm text-muted">Created by <b className="text-ink">{c.creatorName}</b></p>
              </div>
            </div>
          </div>

          <div className="card p-6 sm:p-8">
            <h2 className="mb-3 text-xl font-bold">The story</h2>
            <p className="whitespace-pre-line text-sm leading-7 text-ink/90">{c.story}</p>
          </div>

          <div className="card flex gap-4 p-6 sm:p-8">
            <span className="h-fit rounded-xl bg-[#fdf0d5] p-3 text-[#8a5a00]"><Gift size={22} /></span>
            <div>
              <h2 className="text-lg font-bold">Reward for supporters</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{c.rewardInfo}</p>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card p-6">
            <p className="text-3xl font-extrabold tracking-tight text-brand">{(c.amountRaised || 0).toLocaleString()} <span className="text-base font-semibold text-muted">credits raised</span></p>
            <p className="mt-1 text-sm text-muted">of {(c.fundingGoal || 0).toLocaleString()} credit goal</p>
            <div className="mt-4"><ProgressBar raised={c.amountRaised} goal={c.fundingGoal} /></div>
            <p className="mt-2 text-right text-xs font-bold text-muted">{percent(c.amountRaised, c.fundingGoal)}% funded</p>

            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-surface-2 p-3"><dt className="flex items-center gap-1 text-xs text-muted"><Users size={13} /> Backers</dt><dd className="mt-1 font-extrabold">{c.backers}</dd></div>
              <div className="rounded-xl bg-surface-2 p-3"><dt className="flex items-center gap-1 text-xs text-muted"><Calendar size={13} /> Time left</dt><dd className="mt-1 font-extrabold">{ended ? "Ended" : `${left} days`}</dd></div>
              <div className="col-span-2 rounded-xl bg-surface-2 p-3"><dt className="flex items-center gap-1 text-xs text-muted"><Target size={13} /> Deadline</dt><dd className="mt-1 font-extrabold">{formatDate(c.deadline)}</dd></div>
            </dl>
          </div>

          <div className="card p-6">
            <h2 className="mb-4 text-lg font-bold">Support this campaign</h2>
            {form}
          </div>

          {role === "supporter" && c.status === "approved" && (
            <button className="btn btn-ghost w-full" onClick={() => setReportOpen(true)}><Flag size={15} /> Report this campaign</button>
          )}
        </aside>
      </div>
      <ReportModal open={reportOpen} onClose={() => setReportOpen(false)} campaignId={id} />
    </div>
  );
}
