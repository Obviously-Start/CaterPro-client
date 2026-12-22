"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<{ from: string; text: string }[]>([]);
  const [busy, setBusy] = useState(false);

  const send = async () => {
    const message = input.trim();
    if (!message || busy) return;
    setInput("");
    setBusy(true);
    setChat((c) => [...c, { from: "You", text: message }]);
    let text: string;
    try {
      text = (await api("/api/ai/chat", "POST", { message })).reply;
    } catch (e) {
      text = (e as Error).message;
    }
    setChat((c) => [...c, { from: "CaterPro Assistant", text }]);
    setBusy(false);
  };

  return (
    <main className="mx-auto max-w-2xl space-y-4 px-4 py-10">
      <h1 className="text-3xl font-bold">CaterPro Assistant</h1>
      {chat.map((m, i) => (
        <div key={i} className="rounded-2xl border border-stone-200 bg-white p-4 text-stone-800">
          <p className="text-sm font-semibold text-emerald-700">{m.from}</p>
          <p className="whitespace-pre-wrap">{m.text}</p>
        </div>
      ))}
      {busy && <p className="animate-pulse">Thinking...</p>}
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Birthday party, 80 guests, budget 40,000 BDT" aria-label="Message" className="min-w-0 flex-1 rounded-xl border border-stone-300 px-4 py-3" />
        <button onClick={send} disabled={busy} className="rounded-xl bg-emerald-700 px-6 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60">Send</button>
      </div>
    </main>
  );
}