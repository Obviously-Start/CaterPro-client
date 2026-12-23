
"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import {
  Bot,
  Send,
  UserRound,
  Sparkles,
  Loader2,
  MessageCircle,
} from "lucide-react";

interface Message {
  from: "You" | "CaterPro Assistant";
  text: string;
}

const suggestions = [
  "Suggest a birthday package for 80 guests within 40,000 BDT.",
  "What catering packages are suitable for a wedding?",
  "Explain CaterPro's booking and payment process.",
];

export default function AssistantPage() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<Message[]>([
    {
      from: "CaterPro Assistant",
      text: "Hello! I'm your CaterPro Assistant. Tell me about your event, guest count, budget and food preferences. I'll help you explore suitable catering packages.",
    },
  ]);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const send = async (customMessage?: string) => {
    const message = (customMessage || input).trim();

    if (!message || busy) return;

    setInput("");
    setError("");
    setBusy(true);

    setChat((previous) => [
      ...previous,
      { from: "You", text: message },
    ]);

    try {
      const result = await api("/api/ai/chat", "POST", {
        message,
      });

      if (!result.reply) {
        throw new Error("The assistant returned an empty response.");
      }

      setChat((previous) => [
        ...previous,
        {
          from: "CaterPro Assistant",
          text: result.reply,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to contact CaterPro Assistant."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-10 text-white sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d5a653]/30 bg-[#d5a653]/10 text-[#d5a653]">
            <Bot size={32} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-[#d5a653]">
            Your Catering Guide
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            CaterPro <span className="text-[#d5a653]">Assistant</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-zinc-400">
            Get help choosing catering packages, understanding menus,
            estimating event costs and learning about bookings.
          </p>
        </header>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-[#191713] p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
              <Sparkles size={20} />
            </span>

            <div>
              <h2 className="text-sm font-semibold">
                CaterPro Assistant
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                AI-powered catering guidance
              </p>
            </div>

            <span className="ml-auto flex items-center gap-2 text-xs text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Ready
            </span>
          </div>

          <div className="max-h-[520px] min-h-[350px] space-y-5 overflow-y-auto p-4 sm:p-6">
            {chat.map((message, index) => {
              const isAssistant =
                message.from === "CaterPro Assistant";

              return (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {isAssistant && (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
                      <Bot size={19} />
                    </span>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      isAssistant
                        ? "border border-white/10 bg-[#1c1c1c]"
                        : "bg-[#d5a653] text-black"
                    }`}
                  >
                    <p
                      className={`mb-2 text-xs font-bold ${
                        isAssistant
                          ? "text-[#d5a653]"
                          : "text-black/60"
                      }`}
                    >
                      {message.from}
                    </p>

                    <p className="whitespace-pre-wrap text-sm leading-7">
                      {message.text}
                    </p>
                  </div>

                  {!isAssistant && (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                      <UserRound size={19} />
                    </span>
                  )}
                </div>
              );
            })}

            {busy && (
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
                  <Bot size={19} />
                </span>

                <span className="flex items-center gap-2">
                  <Loader2
                    size={16}
                    className="animate-spin text-[#d5a653]"
                  />
                  Thinking about your event...
                </span>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                {error}
                <button
                  onClick={() => setError("")}
                  className="ml-3 underline"
                >
                  Dismiss
                </button>
              </div>
            )}
          </div>

          {chat.length === 1 && (
            <div className="border-t border-white/10 px-4 py-5 sm:px-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-zinc-500">
                <MessageCircle size={15} />
                TRY ASKING
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => send(suggestion)}
                    disabled={busy}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left text-xs leading-5 text-zinc-400 transition hover:border-[#d5a653]/40 hover:text-[#d5a653] disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
            className="flex gap-3 border-t border-white/10 bg-[#101010] p-4 sm:p-5"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Describe your event and requirements..."
              aria-label="Message CaterPro Assistant"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-[#d5a653]/50"
            />

            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d5a653] text-black transition hover:bg-[#edc77e] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={19} />
            </button>
          </form>
        </section>

        <p className="mt-4 text-center text-xs leading-6 text-zinc-600">
          CaterPro Assistant uses available platform package information.
          Always verify event requirements before submitting a booking.
        </p>
      </div>
    </main>
  );
}
