"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Mail, Lock, Upload, ArrowRight, Link2 } from "lucide-react";
import GoogleButton from "@/components/GoogleButton";
import AuthField from "@/components/ui/AuthField";
import { Avatar, Spinner, PageLoader } from "@/components/ui/kit";
import { useAuth } from "@/providers/AuthProvider";
import { api, setToken } from "@/lib/api";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { safePath } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name";
  if (!EMAIL_RE.test(f.email)) e.email = "Enter a valid email address";
  if (f.photo && !/^https?:\/\/.+/i.test(f.photo)) e.photo = "Photo URL must start with http:// or https://";
  if (f.password.length < 6) e.password = "At least 6 characters";
  else if (!/[A-Z]/.test(f.password)) e.password = "Add at least one uppercase letter";
  else if (!/[a-z]/.test(f.password)) e.password = "Add at least one lowercase letter";
  return e;
}

export default function RegisterForm() {
  const router = useRouter();
  const redirect = safePath(useSearchParams().get("redirect"), "/dashboard");
  const { user, loading } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", photo: "", password: "", role: "supporter" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    if (!loading && user) router.replace(redirect);
  }, [loading, user, redirect, router]);

  const finish = (token, message) => {
    setToken(token);
    notify.success(message);
    router.replace(redirect);
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file); // imgBB
      setForm((f) => ({ ...f, photo: url }));
      notify.success("Photo uploaded");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      const { token } = await api("/auth/register", { method: "POST", body: form });
      finish(token, `Account created! You received ${form.role === "creator" ? 20 : 50} credits.`);
    } catch (err) {
      // an existing email shows under the email field
      if (err.status === 409) setErrors({ email: err.message });
      else notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  const google = async (credential) => {
    setBusy(true);
    try {
      const { token } = await api("/auth/google", {
        method: "POST",
        body: { credential, role: form.role },
      });
      finish(token, "Welcome to FundNest!");
    } catch (err) {
      notify.error(err?.message || "Google sign-up failed");
    } finally {
      setBusy(false);
    }
  };

  if (loading || user) return <PageLoader />;

  return (
    <div className="flex min-h-[calc(100vh-4.25rem)] items-center justify-center px-4 py-10">
      <div className="card w-full max-w-lg p-6 shadow-xl sm:p-8">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Create your account</h1>
          <p className="mt-2 text-sm text-muted">Supporters start with 50 credits, creators with 20</p>
        </div>

        <form onSubmit={submit} className="space-y-4" noValidate>
          <AuthField
            id="name"
            icon={<User size={17} />}
            label="Full name"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            placeholder="Your name"
            error={errors.name}
          />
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

          <div>
            <AuthField
              id="photo"
              icon={<Link2 size={17} />}
              label="Profile picture URL"
              type="url"
              value={form.photo}
              onChange={set("photo")}
              placeholder="https://..."
              error={errors.photo}
            />
            <div className="mt-2 flex items-center gap-3">
              <Avatar src={form.photo} name={form.name} size={40} />
              <label className="btn btn-ghost btn-sm cursor-pointer">
                {uploading ? <Spinner size={14} /> : <Upload size={14} />}{" "}
                {uploading ? "Uploading..." : "Upload a photo instead"}
                <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
              </label>
            </div>
          </div>

          <AuthField
            id="password"
            icon={<Lock size={17} />}
            label="Password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={set("password")}
            placeholder="6+ characters, upper and lower case"
            error={errors.password}
          />

          <div>
            <label htmlFor="role" className="label">
              I want to join as
            </label>
            <select id="role" className="input" value={form.role} onChange={set("role")}>
              <option value="supporter">Supporter (back campaigns)</option>
              <option value="creator">Creator (launch campaigns)</option>
            </select>
          </div>

          <button type="submit" disabled={busy || uploading} className="btn btn-primary w-full py-3">
            {busy ? <Spinner size={18} className="text-white" /> : <>Create account <ArrowRight size={16} /></>}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs text-muted">or sign up with the role above</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className={busy || uploading ? "pointer-events-none opacity-60" : ""}>
          <GoogleButton onCredential={google} text="signup_with" />
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link href={`/auth/login?redirect=${encodeURIComponent(redirect)}`} className="font-bold text-brand hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}