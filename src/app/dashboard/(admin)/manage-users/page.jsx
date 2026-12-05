"use client";

import { useEffect, useState } from "react";
import { Trash2, Search } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { useAuth } from "@/providers/AuthProvider";
import { notify } from "@/lib/notify";
import { PageHeader, Avatar, Pagination, ConfirmModal, TableCard, TableSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";

const ROLES = ["supporter", "creator", "admin"];

export default function ManageUsersPage() {
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const { data, loading, error, reload } = useAsync(() => api("/admin/users", { auth: true, query: { page, search } }), [page, search]);
  const [toDelete, setToDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setSearch(input.trim()); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const changeRole = async (u, role) => {
    try {
      await api(`/admin/users/${u._id}/role`, { method: "PATCH", auth: true, body: { role } });
      notify.success(`${u.name} is now a ${role}`);
      reload();
    } catch (err) {
      notify.error(err.message);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      await api(`/admin/users/${toDelete._id}`, { method: "DELETE", auth: true });
      notify.success("User removed");
      setToDelete(null);
      reload();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title="Manage users" subtitle="Change roles or remove accounts." />
      <div className="relative mb-4 max-w-sm">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input !pl-10" placeholder="Search name or email..." value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search users" />
      </div>

      {error ? <ErrorBox message={error.message} onRetry={reload} /> : (
        <TableCard>
          {loading ? <TableSkeleton /> : !data.items.length ? <div className="p-6"><EmptyState title="No users found" /></div> : (
            <table className="tbl">
              <thead><tr><th>User</th><th>Email</th><th>Credits</th><th>Role</th><th className="text-right">Action</th></tr></thead>
              <tbody>
                {data.items.map((u) => {
                  const isMe = u.email === me.email;
                  return (
                    <tr key={u._id}>
                      <td><div className="flex items-center gap-3"><Avatar src={u.photo} name={u.name} size={36} /><span className="font-semibold">{u.name}</span></div></td>
                      <td className="text-muted">{u.email}</td>
                      <td className="font-bold">{u.credits.toLocaleString()}</td>
                      <td>
                        <select className="input !w-36 !py-1.5 capitalize" value={u.role} disabled={isMe} onChange={(e) => changeRole(u, e.target.value)} aria-label={`Role for ${u.name}`}>
                          {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </td>
                      <td className="text-right"><button className="btn btn-danger btn-sm" disabled={isMe} onClick={() => setToDelete(u)} aria-label={`Remove ${u.name}`}><Trash2 size={14} /> Remove</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </TableCard>
      )}
      {data && <Pagination page={data.page} pages={data.pages} onChange={setPage} />}
      <ConfirmModal open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={remove} loading={busy} title="Remove this user?" message={`${toDelete?.name} will be deleted. If they are a creator, their campaigns are removed and supporters are refunded.`} confirmText="Remove user" />
    </div>
  );
}
