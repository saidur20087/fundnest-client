"use client";

import { useState } from "react";
import { Modal, Spinner } from "@/components/ui/kit";
import { REPORT_REASONS } from "@/lib/constants";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";

export default function ReportModal({ open, onClose, campaignId }) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/reports", { method: "POST", auth: true, body: { campaignId, reason, details } });
      notify.success("Report sent. Thank you for keeping FundNest safe.");
      setDetails("");
      onClose();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Report this campaign">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="reason">Reason</label>
          <select id="reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)}>
            {REPORT_REASONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="details">Details (optional)</label>
          <textarea id="details" className="input min-h-24" maxLength={500} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Tell the admin what looks wrong..." />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-danger" disabled={busy}>{busy && <Spinner size={14} />} Send report</button>
        </div>
      </form>
    </Modal>
  );
}
