"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Row = { _id: string; value: number };

const titles: Record<string, string> = {
  statuses: "Booking Status", monthly: "Monthly Revenue (BDT)", popular: "Popular Packages",
  awaiting: "Awaiting Payment", perManager: "Bookings per Manager",
};

export default function Analytics() {
  const [data, setData] = useState<Record<string, Row[]>>();
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/analytics").then((json) => setData(json.data)).catch((e) => setError(e.message));
  }, []);

  if (!data) return <p className="p-6">{error || "Loading..."}</p>;

  return (
    <main className="grid gap-4 p-6 lg:grid-cols-2">
      {Object.entries(data).map(([key, rows]) => (
        <section key={key} className="surface-card space-y-3 p-5">
          <h2 className="font-bold">{titles[key]}</h2>
          {!rows.length && <p>No data yet.</p>}
          {rows.map((r) => (
            <div key={r._id}>
              <p className="flex justify-between text-sm"><span>{r._id}</span><span>{r.value}</span></p>
              <div className="h-2 rounded bg-emerald-700" style={{ width: `${(r.value / Math.max(...rows.map((x) => x.value))) * 100}%` }} />
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}