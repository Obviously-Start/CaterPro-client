"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

const menus: Record<string, string[]> = {
  Customer: ["", "packages", "bookings", "payments", "profile"],
  Manager: ["", "analytics", "packages", "bookings", "events", "payments", "profile"],
  Admin: ["", "analytics", "users", "customers", "managers", "packages", "categories", "bookings", "transactions"],
};

type Update = { _id: string; status: string; packageSnapshot: { name: string } };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data, isPending } = authClient.useSession();
  const role = (data?.user as { role?: string } | undefined)?.role || "Customer";
  const userId = data?.user.id;
  const [updates, setUpdates] = useState<Update[]>([]);

  useEffect(() => {
    if (!isPending && !userId) window.location.replace("/login");
  }, [isPending, userId]);

  useEffect(() => {
    if (!userId || role !== "Customer") return;
    api("/api/bookings/my")
      .then((json) => setUpdates((json.data || []).filter((b: Update) => ["Confirmed", "Rejected"].includes(b.status)).slice(0, 3)))
      .catch(() => setUpdates([]));
  }, [userId, role]);

  if (isPending || !data) return <p className="p-10 text-center">Loading...</p>;

  return (
    <div className="dashboard flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-white/10 p-4 md:w-60 md:border-b-0 md:border-r">
        <p className="font-bold">{data.user.name}</p>
        <p className="mb-4 text-sm text-neutral-400">{role}</p>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {menus[role]?.map((item) => (
            <Link key={item} href={`/dashboard/${role.toLowerCase()}${item ? `/${item}` : ""}`} className="rounded-lg px-4 py-2 capitalize transition hover:bg-white/10">
              {item || "Overview"}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        {updates.map((u) => (
          <p key={u._id} role="status" className="mx-6 mt-4 rounded-lg border border-white/10 p-3 text-sm">
            {u.packageSnapshot.name}: booking {u.status.toLowerCase()}
          </p>
        ))}
        {children}
      </div>
    </div>
  );
}