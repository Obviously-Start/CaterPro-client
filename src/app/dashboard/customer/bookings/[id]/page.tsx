"use client";

import { Suspense, use, useEffect, useState } from "react";
import { api } from "@/lib/api";

type Booking = {
  _id: string; eventDate: string; eventLocation: string; guestCount: number; specialRequests?: string;
  totalAmount: number; status: string; paymentStatus: string;
  packageSnapshot: { name: string; pricePerPerson: number; menuItems?: { name: string }[] };
};

function Details({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [b, setB] = useState<Booking>();
  const [message, setMessage] = useState("Loading...");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api("/api/bookings/my")
      .then((json) => {
        const found = (json.data || json.bookings || []).find((x: Booking) => x._id === id);
        setB(found);
        const result = new URLSearchParams(window.location.search).get("payment");
        setMessage(!found ? "Booking not found." : result ? `Payment ${result}.` : "");
      })
      .catch((e) => setMessage(e.message));
  }, [id]);

  const pay = async () => {
    setBusy(true);
    try {
      window.location.assign((await api("/api/payments/init", "POST", { bookingId: id })).url);
    } catch (e) {
      setMessage((e as Error).message);
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl space-y-4 px-4 py-10">
      {message && <p role="status" className="rounded-xl bg-amber-50 p-4 text-amber-900">{message}</p>}
      {b && (
        <section className="space-y-3 rounded-2xl border border-stone-200 bg-white p-6 text-stone-800 shadow-sm">
          <h1 className="text-2xl font-bold">{b.packageSnapshot.name}</h1>
          <p>{new Date(b.eventDate).toLocaleDateString("en-GB")} · {b.eventLocation}</p>
          <p>{b.guestCount} guests × ৳{b.packageSnapshot.pricePerPerson} = <strong>৳{b.totalAmount}</strong></p>
          <p>Status: {b.status} · Payment: {b.paymentStatus}</p>
          {b.specialRequests && <p>Special instructions: {b.specialRequests}</p>}
          <ul className="list-disc pl-5">{b.packageSnapshot.menuItems?.map((m) => <li key={m.name}>{m.name}</li>)}</ul>
          {b.status === "Completed" && b.paymentStatus !== "Paid" && (
            <button onClick={pay} disabled={busy} className="w-full rounded-xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60">
              {busy ? "Please wait..." : "Pay Now"}
            </button>
          )}
        </section>
      )}
    </main>
  );
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<p className="p-10 text-center">Loading...</p>}><Details params={params} /></Suspense>;
}