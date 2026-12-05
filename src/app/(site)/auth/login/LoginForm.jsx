"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, ArrowRight } from "lucide-react";
import GoogleButton from "@/components/GoogleButton";
import AuthField from "@/components/ui/AuthField";
import { Spinner, PageLoader } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { api, setToken } from "@/lib/api";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const router = useRouter();
  const redirect = safePath(useSearchParams().get("redirect"), "/dashboard");
  const { user, loading } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    if (!loading && user) router.replace(redirect);
  }, [loading, user, redirect, router]);

  const finish = (token) => {
    setToken(token);
    notify.success("Welcome back!");
    router.replace(redirect);
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!EMAIL_RE.test(form.email)) errs.email = "Enter a valid email address";
    if (!form.password) errs.password = "Enter your password";
    setErrors(errs);
    setFormError("");
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const { token } = await api("/auth/login", { method: "POST", body: form });
      finish(token);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const google = async (credential) => {
    setFormError("");
    setBusy(true);
    try {
      const { token } = await api("/auth/google", {
        method: "POST",
        body: { credential },
      });
      finish(token);
    } catch (err) {
      const msg = err?.message || "Google sign-in failed";
      setFormError(msg);
      notify.error(msg);
    } finally {
      setBusy(false);
    }
  };

  if (loading || user) return <PageLoader />;

  return (
    <div className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-6 shadow-xl sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-sm text-muted">Login to keep supporting and creating</p>
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          <AuthField
            id="email"
            icon={<Mail size={17} />}
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            placeholder="name@example.com"
            error={errors.email}
          />
          <AuthField
            id="password"
            icon={<Lock size={17} />}
            label="Password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={set("password")}
            placeholder="Your password"
            error={errors.password}
          />
          {formError && (
            <p
              role="alert"
              className="rounded-xl border border-[#f5c2bd] bg-[#feecea] p-3 text-sm font-semibold text-danger"
            >
              {formError}
            </p>
          )}
          <button type="submit" disabled={busy} className="btn btn-primary w-full py-3">
            {busy ? <Spinner size={18} className="text-white" /> : <>Login <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs text-muted">or</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <GoogleButton onCredential={google} text="continue_with" />

        <p className="mt-6 text-center text-sm text-muted">
          New to FundNest?{" "}
          <Link
            href={`/auth/register?redirect=${encodeURIComponent(redirect)}`}
            className="font-bold text-brand hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}