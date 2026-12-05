"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleX } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { PageLoader } from "@/components/ui/kit";

// React strict mode runs effects twice in dev. Share one request per Stripe session.
const inflight = new Map();

export default function SuccessClient() {
  const sessionId = useSearchParams().get("session_id");
  const { refresh } = useAuth();

  const { data, error, loading } = useAsync(async () => {
    if (!sessionId) throw new Error("Missing payment session");
    if (!inflight.has(sessionId)) {
      inflight.set(
        sessionId,
        (async () => {
          // the server asks Stripe if it was really paid, then adds the credits once
          const result = await api("/payments/confirm", { method: "POST", auth: true, body: { sessionId } });
          refresh(); // header shows the new balance
          if (result.newPayment) {
            notify.success(`${result.credits} credits added to your account!`);
            import("canvas-confetti").then((m) => m.default({ particleCount: 110, spread: 80, origin: { y: 0.6 } }));
          }
          return result;
        })()
      );
    }
    return inflight.get(sessionId);
  }, [sessionId]);

  if (loading) return <PageLoader label="Confirming your payment with Stripe..." />;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center text-center">
      {error ? (
        <>
          <span className="mb-4 rounded-2xl bg-[#feecea] p-4 text-danger"><CircleX size={36} /></span>
          <h1 className="text-2xl font-bold">Payment not confirmed</h1>
          <p className="mt-2 text-sm text-muted">{error.message}</p>
          <Link href="/dashboard/purchase-credit" className="btn btn-primary mt-6">Try again</Link>
        </>
      ) : (
        <>
          <span className="mb-4 rounded-2xl bg-[#e3f3ec] p-4 text-brand"><CircleCheck size={36} /></span>
          <h1 className="text-2xl font-bold">Payment successful!</h1>
          <p className="mt-2 text-sm text-muted">{data.credits} credits were added. Your balance is now <b>{data.balance.toLocaleString()}</b> credits.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/dashboard/explore" className="btn btn-primary">Explore campaigns</Link>
            <Link href="/dashboard/payment-history" className="btn btn-ghost">Payment history</Link>
          </div>
        </>
      )}
    </div>
  );
}
