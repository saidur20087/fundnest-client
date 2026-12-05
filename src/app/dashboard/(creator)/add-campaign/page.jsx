"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";
import { api } from "@/lib/api";
import { uploadImage } from "@/lib/upload";
import { notify } from "@/lib/notify";
import { CATEGORIES } from "@/lib/constants";
import { PageHeader, Spinner } from "@/components/ui/kit";

function Field({ label, id, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export default function AddCampaignPage() {
  const router = useRouter();
  const tomorrow = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
  const [f, setF] = useState({
    title: "", story: "", category: CATEGORIES[0], fundingGoal: "", minContribution: "", deadline: "", rewardInfo: "", imageUrl: "",
  });
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file); // imgBB
      setF((s) => ({ ...s, imageUrl: url }));
      notify.success("Cover image uploaded");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!f.imageUrl) return notify.error("Please upload a cover image");
    setBusy(true);
    try {
      await api("/campaigns", {
        method: "POST",
        auth: true,
        body: { ...f, fundingGoal: Number(f.fundingGoal), minContribution: Number(f.minContribution) },
      });
      notify.success("Campaign submitted! It will appear after the admin approves it.");
      router.push("/dashboard/my-campaigns");
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Add new campaign" subtitle="New campaigns stay hidden until an admin approves them." />
      <form onSubmit={submit} className="card space-y-5 p-5 sm:p-8">
        <Field label="Campaign title" id="title">
          <input id="title" className="input" required minLength={5} maxLength={120} value={f.title} onChange={set("title")} placeholder="Give your campaign a clear name" />
        </Field>
        <Field label="Your story" id="story" hint="Explain the problem, your plan and how the credits will be used.">
          <textarea id="story" className="input min-h-40" required minLength={30} maxLength={6000} value={f.story} onChange={set("story")} />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" id="category">
            <select id="category" className="input" value={f.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </Field>
          <Field label="Deadline" id="deadline">
            <input id="deadline" type="date" className="input" required min={tomorrow} value={f.deadline} onChange={set("deadline")} />
          </Field>
          <Field label="Funding goal (credits)" id="goal">
            <input id="goal" type="number" min="1" step="1" className="input" required value={f.fundingGoal} onChange={set("fundingGoal")} placeholder="e.g. 1500" />
          </Field>
          <Field label="Minimum contribution (credits)" id="min">
            <input id="min" type="number" min="1" step="1" className="input" required value={f.minContribution} onChange={set("minContribution")} placeholder="e.g. 10" />
          </Field>
        </div>

        <Field label="Reward for supporters" id="reward" hint="What do supporters receive for backing you?">
          <textarea id="reward" className="input min-h-20" required minLength={3} maxLength={600} value={f.rewardInfo} onChange={set("rewardInfo")} />
        </Field>

        <div>
          <span className="label">Cover image</span>
          {f.imageUrl ? (
            <div className="relative inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.imageUrl} alt="Cover preview" className="h-40 w-64 rounded-xl border border-line object-cover" />
              <button type="button" onClick={() => setF((s) => ({ ...s, imageUrl: "" }))} className="absolute -right-2 -top-2 rounded-full bg-danger p-1 text-white" aria-label="Remove image"><X size={14} /></button>
            </div>
          ) : (
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line px-6 py-10 text-sm text-muted transition hover:border-brand">
              {uploading ? <Spinner /> : <Upload size={22} />}
              {uploading ? "Uploading..." : "Click to upload a cover image (max 5MB)"}
              <input type="file" accept="image/*" className="sr-only" onChange={onFile} disabled={uploading} />
            </label>
          )}
        </div>

        <div className="flex justify-end border-t border-line pt-5">
          <button type="submit" className="btn btn-primary px-8" disabled={busy || uploading}>{busy && <Spinner size={16} className="text-white" />} Submit campaign</button>
        </div>
      </form>
    </div>
  );
}
