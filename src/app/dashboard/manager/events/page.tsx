"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Booking = { _id: string; eventType: string; eventDate: string; eventLocation: string; guestCount: number; totalAmount: number; status: string };

const next: Record<string, string> = { Confirmed: "Preparation", Preparation: "In Progress", "In Progress": "Completed" };

export default function EventsPage() {
  const [items, setItems] = useState<Booking[]>([]);
  const [message, setMessage] = useState("Loading...");

  const load = () =>
    api("/api/bookings/manager")
      .then((json) => {
        const list = (json.data || json.bookings || []).filter((b: Booking) => next[b.status] || b.status === "Completed");
        setItems(list);
        setMessage(list.length ? "" : "No events yet.");
      })
      .catch((e) => setMessage(e.message));

  useEffect(() => { load(); }, []);

  const advance = async (b: Booking) => {
    try {
      await api(`/api/bookings/${b._id}/status`, "PATCH", { status: next[b.status] });
      await load();
    } catch (e) {
      setMessage((e as Error).message);
    }
  };

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">Events</h1>
      {message && <p>{message}</p>}
      {items.map((b) => (
        <article key={b._id} className="rounded-2xl border border-stone-200 bg-white p-5 text-stone-800">
          <h2 className="font-semibold">{b.eventType} · {b.status}</h2>
          <p>{new Date(b.eventDate).toLocaleDateString("en-GB")} · {b.eventLocation} · {b.guestCount} guests · ৳{b.totalAmount}</p>
          {next[b.status] && (
            <button onClick={() => advance(b)} className="mt-3 rounded-xl bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">Mark as {next[b.status]}</button>
          )}
        </article>
      ))}
    </main>
  );
}