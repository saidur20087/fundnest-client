"use client";

import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/providers/AuthProvider";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { formatDate } from "@/lib/utils";
import { PageHeader, StatusBadge, TableCard, TableSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

function SupporterPayments() {
  const { data, loading, error, reload } = useAsync(() => api("/payments/mine", { auth: true }), []);
  return (
    <>
      <PageHeader title="Payment history" subtitle="Credits you purchased with Stripe." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title="No purchases yet" /></div> : (
            <table className="tbl">
              <thead><tr><th>Date</th><th>Transaction ID</th><th>Credits</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {data.map((p) => (
                  <tr key={p._id}>
                    <td className="whitespace-nowrap text-muted">{formatDate(p.date)}</td>
                    <td className="max-w-[220px] truncate font-mono text-xs">{p.transactionId}</td>
                    <td className="font-bold">+{p.credits.toLocaleString()}</td>
                    <td>${Number(p.amount).toFixed(2)}</td>
                    <td><StatusBadge status={p.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
    </>
  );
}

function CreatorPayments() {
  const { data, loading, error, reload } = useAsync(() => api("/withdrawals/mine", { auth: true }), []);
  return (
    <>
      <PageHeader title="Payment history" subtitle="Your withdrawal requests and payouts." />
      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.length ? <div className="p-6"><EmptyState title="No withdrawals yet" /></div> : (
            <table className="tbl">
              <thead><tr><th>Date</th><th>Credits</th><th>Amount</th><th>Payment system</th><th>Account</th><th>Status</th></tr></thead>
              <tbody>
                {data.map((w) => (
                  <tr key={w._id}>
                    <td className="whitespace-nowrap text-muted">{formatDate(w.withdraw_date)}</td>
                    <td className="font-bold">{w.withdrawal_credit.toLocaleString()}</td>
                    <td>${Number(w.withdrawal_amount).toFixed(2)}</td>
                    <td>{w.payment_system}</td>
                    <td className="max-w-[160px] truncate">{w.account_number}</td>
                    <td><StatusBadge status={w.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
    </>
  );
}

function ByRole() {
  const { role } = useAuth();
  return role === "creator" ? <CreatorPayments /> : <SupporterPayments />;
}

export default function PaymentHistoryPage() {
  return (
    <RequireAuth roles={["supporter", "creator"]}>
      <ByRole />
    </RequireAuth>
  );
}
