"use client";

import { useState } from "react";
import { Wallet, CircleAlert } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { CREDITS_PER_DOLLAR, MIN_WITHDRAW_CREDITS, PAYMENT_SYSTEMS } from "@/lib/constants";
import { PageHeader, StatCard, ErrorBox, Skeleton, Spinner } from "@/components/ui/kit";

export default function WithdrawalsPage() {
  const { refresh } = useAuth();
  const { data: s, loading, error, reload } = useAsync(() => api("/withdrawals/summary", { auth: true }), []);
  const [credits, setCredits] = useState("");
  const [system, setSystem] = useState(PAYMENT_SYSTEMS[0]);
  const [account, setAccount] = useState("");
  const [busy, setBusy] = useState(false);

  // not editable: it follows the credits automatically (20 credits = $1)
  const amount = credits ? (Number(credits) / CREDITS_PER_DOLLAR).toFixed(2) : "0.00";

  const submit = async (e) => {
    e.preventDefault();
    const value = Number(credits);
    if (!Number.isInteger(value) || value < MIN_WITHDRAW_CREDITS) return notify.error(`The minimum withdrawal is ${MIN_WITHDRAW_CREDITS} credits`);
    if (value > s.availableCredits) return notify.error("You cannot withdraw more than your raised credits");
    setBusy(true);
    try {
      await api("/withdrawals", { method: "POST", auth: true, body: { credits: value, paymentSystem: system, accountNumber: account } });
      notify.success("Withdrawal request sent. The admin will process it.");
      setCredits("");
      setAccount("");
      reload();
      refresh();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Withdrawals" subtitle="Turn the credits you raised into real money (20 credits = $1)." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : loading ? (
        <Skeleton className="h-64" />
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            <StatCard icon={<Wallet size={22} />} label="Credits you can withdraw" value={s.availableCredits.toLocaleString()} tone="green" />
            <StatCard icon={<Wallet size={22} />} label="Equivalent amount" value={`$${s.availableAmount.toFixed(2)}`} tone="amber" />
          </div>
          {s.pendingCredits > 0 && <p className="mb-6 rounded-xl bg-[#fdf0d5] p-3 text-sm font-semibold text-[#8a5a00]">{s.pendingCredits.toLocaleString()} credits are already in a pending withdrawal request.</p>}

          {!s.canWithdraw ? (
            <div className="card flex items-start gap-3 p-6">
              <CircleAlert className="mt-0.5 shrink-0 text-danger" size={22} />
              <div>
                <p className="font-bold text-danger">Insufficient credit</p>
                <p className="mt-1 text-sm text-muted">You need at least {MIN_WITHDRAW_CREDITS} raised credits ($10) to withdraw. Keep growing your campaigns!</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="card space-y-5 p-5 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="credits">Credits to withdraw</label>
                  <input id="credits" type="number" required min={MIN_WITHDRAW_CREDITS} max={s.availableCredits} step="1" className="input" value={credits} onChange={(e) => setCredits(e.target.value)} placeholder={`${MIN_WITHDRAW_CREDITS} to ${s.availableCredits}`} />
                </div>
                <div>
                  <label className="label" htmlFor="amount">Withdraw amount ($)</label>
                  <input id="amount" className="input" value={amount} readOnly aria-readonly="true" />
                </div>
                <div>
                  <label className="label" htmlFor="system">Payment system</label>
                  <select id="system" className="input" value={system} onChange={(e) => setSystem(e.target.value)}>{PAYMENT_SYSTEMS.map((p) => <option key={p}>{p}</option>)}</select>
                </div>
                <div>
                  <label className="label" htmlFor="account">Account number</label>
                  <input id="account" className="input" required minLength={3} maxLength={80} value={account} onChange={(e) => setAccount(e.target.value)} placeholder={system === "Stripe" ? "Stripe account id (acct_...)" : "Your account number"} />
                </div>
              </div>
              <div className="flex justify-end border-t border-line pt-5">
                <button type="submit" className="btn btn-primary px-8" disabled={busy}>{busy && <Spinner size={16} className="text-white" />} Withdraw</button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
}
