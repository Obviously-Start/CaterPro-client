"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type User = { _id?: string; id?: string; name: string; email: string; role: string };

export default function CustomersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("Loading...");

  const load = () =>
    api("/api/users")
      .then((json) => { setUsers(json.data || json.users || []); setMessage(""); })
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const changeRole = async (id: string, role: string) => {
    if (!window.confirm(`Change role to ${role}?`)) return;
    try {
      await api(`/api/users/${id}/role`, "PATCH", { role });
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  const shown = users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Customers and Roles</h1>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email" aria-label="Search" className="w-full max-w-md rounded-xl border px-4 py-3" />
      {message && <p>{message}</p>}
      {shown.map((u) => {
        const id = u.id || u._id || "";
        return (
          <div key={id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4">
            <div><p className="font-semibold">{u.name}</p><p className="text-sm">{u.email}</p></div>
            <select value={u.role} onChange={(e) => changeRole(id, e.target.value)} aria-label="Role" className="rounded-lg border px-3 py-2">
              <option>Customer</option><option>Manager</option><option>Admin</option>
            </select>
          </div>
        );
      })}
    </main>
  );
}