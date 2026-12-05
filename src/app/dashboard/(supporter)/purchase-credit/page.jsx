"use client";

import { useState } from "react";
import { Coins, ShieldCheck } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { PageHeader, ErrorBox, Skeleton, Spinner } from "@/components/ui/kit";

export default function PurchaseCreditPage() {
  const { credits } = useAuth();
  const { data, loading, error, reload } = useAsync(() => api("/payments/packages"), []);
  const [busyId, setBusyId] = useState("");

  const buy = async (pkg) => {
    setBusyId(pkg.id);
    try {
      const { url } = await api("/payments/checkout", { method: "POST", auth: true, body: { packageId: pkg.id } });
      window.location.href = url; // Stripe Checkout
    } catch (err) {
      notify.error(err.message);
      setBusyId("");
    }
  };

  return (
    <div>
      <PageHeader title="Purchase credit" subtitle={`You currently have ${credits.toLocaleString()} credits. Pick a package to add more.`} />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-64" />)}</div>
      ) : (
        <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.map((p, i) => (
            <div key={p.id} className={`card relative flex h-full flex-col p-6 ${i === 2 ? "ring-2 ring-accent" : ""}`}>
              {i === 2 && <span className="badge absolute -top-3 left-6 bg-accent text-accent-ink">Best value</span>}
              <span className="mb-4 inline-flex w-fit rounded-xl bg-[#fdf0d5] p-3 text-[#8a5a00]"><Coins size={22} /></span>
              <p className="text-3xl font-extrabold tracking-tight">{p.credits.toLocaleString()}</p>
              <p className="text-sm font-semibold text-muted">credits</p>
              <p className="mt-5 text-2xl font-bold text-brand">${p.price}</p>
              <p className="mb-6 mt-1 text-xs text-muted">${(p.price / p.credits).toFixed(3)} per credit</p>
              <button className={`btn mt-auto w-full ${i === 2 ? "btn-accent" : "btn-primary"}`} disabled={!!busyId} onClick={() => buy(p)}>
                {busyId === p.id ? <><Spinner size={15} /> Connecting...</> : "Buy now"}
              </button>
            </div>
          ))}
        </div>
      )}
      <p className="mt-8 flex items-center gap-2 text-xs text-muted"><ShieldCheck size={14} /> Payments are handled by Stripe. We never see your card details.</p>
    </div>
  );
}
