"use client";

import { useState } from "react";
import { BadgeDollarSign } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { notify } from "@/lib/notify";
import { formatDate } from "@/lib/utils";
import { PageHeader, TableCard, TableSkeleton, EmptyState, ErrorBox, Spinner } from "@/components/ui/kit";

export default function WithdrawalRequestsPage() {
  const { data, loading, error, reload } = useAsync(() => api("/admin/withdrawals", { auth: true, query: { status: "pending" } }), []);
  const [busyId, setBusyId] = useState("");

  const pay = async (w) => {
    setBusyId(w._id);
    try {
      await api(`/admin/withdrawals/${w._id}/approve`, { method: "PATCH", auth: true });
      notify.success(`Payment marked as successful for ${w.creator_name}`);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusyId("");
    }
  };

  return (
    <div>
      <PageHeader title="Withdrawal requests" subtitle="Pay creators, then press Payment Success." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title="No pending requests" text="Withdrawal requests from creators appear here." /></div> : (
            <table className="tbl">
              <thead><tr><th>Creator</th><th>Credits</th><th>Amount</th><th>Payment system</th><th>Account</th><th>Requested</th><th className="text-right">Action</th></tr></thead>
              <tbody>
                {data.map((w) => (
                  <tr key={w._id}>
                    <td><p className="font-semibold">{w.creator_name}</p><p className="text-xs text-muted">{w.creator_email}</p></td>
                    <td className="font-bold">{w.withdrawal_credit.toLocaleString()}</td>
                    <td className="font-bold text-brand">${Number(w.withdrawal_amount).toFixed(2)}</td>
                    <td>{w.payment_system}</td>
                    <td className="max-w-[170px] truncate font-mono text-xs">{w.account_number}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(w.withdraw_date)}</td>
                    <td className="text-right">
                      <button className="btn btn-primary btn-sm" disabled={!!busyId} onClick={() => pay(w)}>
                        {busyId === w._id ? <Spinner size={13} className="text-white" /> : <BadgeDollarSign size={14} />} Payment Success
                      </button>
                    </td>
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
