"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Payment = { _id: string; transactionId?: string; amount: number; method?: string; status: string; createdAt: string };

export default function PaymentList({ title, path }: { title: string; path: string }) {
  const [items, setItems] = useState<Payment[]>([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    api(path)
      .then((json) => {
        const list: Payment[] = json.data || json.transactions || [];
        setItems(list);
        setMessage(list.length ? "" : "No payments yet.");
      })
      .catch((e) => setMessage(e.message));
  }, [path]);

  const received = items.filter((p) => p.status === "Paid").reduce((sum, p) => sum + p.amount, 0);

  return (
    <main className="space-y-4 p-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="font-semibold">Total paid: ৳{received}</p>
      {message && <p>{message}</p>}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead><tr className="border-b"><th className="p-3">Transaction</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="p-3">{p.transactionId}</td><td>৳{p.amount}</td><td>{p.method}</td><td>{p.status}</td>
                <td>{new Date(p.createdAt).toLocaleDateString("en-GB")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}