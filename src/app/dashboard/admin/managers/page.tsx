"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Application = { _id: string; businessName: string; phone: string; businessAddress: string; status: string };

export default function ManagersPage() {
  const [items, setItems] = useState<Application[]>([]);
  const [message, setMessage] = useState("Loading...");

  const load = () =>
    api("/api/managers/applications")
      .then((json) => {
        const list = json.data || json.applications || [];
        setItems(list);
        setMessage(list.length ? "" : "No applications yet.");
      })
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const decide = async (id: string, decision: string) => {
    try {
      await api(`/api/managers/applications/${id}/decision`, "PATCH", { decision });
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Manager Applications</h1>
      {message && <p>{message}</p>}
      {items.map((a) => (
        <article key={a._id} className="rounded-2xl border p-4">
          <h2 className="font-semibold">{a.businessName} · {a.status}</h2>
          <p>{a.phone} · {a.businessAddress}</p>
          {a.status === "Pending" && (
            <div className="mt-3 flex gap-2">
              <button onClick={() => decide(a._id, "Approved")} className="rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white">Approve</button>
              <button onClick={() => decide(a._id, "Rejected")} className="rounded-xl border border-red-600 px-4 py-2 font-semibold text-red-600">Reject</button>
            </div>
          )}
        </article>
      ))}
    </main>
  );
}