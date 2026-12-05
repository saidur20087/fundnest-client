"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { PageLoader, ErrorBox } from "@/components/ui/kit";
import { loginUrl } from "@/lib/utils";

/**
 * Private route guard.
 * - while the token + profile are loading: spinner (NEVER redirect, so reload keeps you on the page)
 * - no token: go to login and come back afterwards
 * - server unreachable but token exists: show a retry box, do not log the user out
 * - wrong role: friendly "no access" screen
 */
export default function RequireAuth({ roles, children }) {
  const { user, role, loading, hasToken, serverError, refresh } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const goLogin = !loading && !user && !(hasToken && serverError);
  useEffect(() => {
    if (goLogin) router.replace(loginUrl(pathname));
  }, [goLogin, pathname, router]);

  if (loading) return <PageLoader label="Checking your session..." />;
  if (!user && hasToken && serverError) {
    return <div className="mx-auto max-w-md p-8"><ErrorBox message="Cannot reach the server right now." onRetry={refresh} /></div>;
  }
  if (!user) return <PageLoader label="Redirecting to login..." />;

  if (roles && !roles.includes(role)) {
    return (
      <div className="mx-auto flex min-h-[55vh] max-w-md flex-col items-center justify-center text-center">
        <span className="mb-4 rounded-2xl bg-[#feecea] p-4 text-danger"><ShieldAlert size={32} /></span>
        <h1 className="text-xl font-bold">You do not have access</h1>
        <p className="mt-2 text-sm text-muted">This page is only for {roles.join(" / ")} accounts.</p>
        <Link href="/dashboard" className="btn btn-primary mt-6">Back to dashboard</Link>
      </div>
    );
  }
  return children;
}
