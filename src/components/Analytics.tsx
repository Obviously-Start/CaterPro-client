
"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import {
  Users,
  Package,
  ClipboardList,
  CheckCircle2,
  CreditCard,
  Clock,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

interface AnalyticsRow {
  _id: string;
  value: number;
}

interface AnalyticsData {
  overview: Record<string, number>;
  statuses: AnalyticsRow[];
  monthly: AnalyticsRow[];
  popular: AnalyticsRow[];
  awaiting: AnalyticsRow[];
  perManager: AnalyticsRow[];
}

const adminStats = [
  { key: "totalCustomers", title: "Registered Customers", icon: Users },
  { key: "totalManagers", title: "Catering Managers", icon: Users },
  { key: "totalPackages", title: "Catering Packages", icon: Package },
  { key: "totalBookings", title: "Total Bookings", icon: ClipboardList },
  { key: "totalCompletedEvents", title: "Completed Events", icon: CheckCircle2 },
  { key: "totalRevenueReceived", title: "Revenue Received", icon: CreditCard, currency: true },
];

const managerStats = [
  { key: "totalPackages", title: "Total Packages", icon: Package },
  { key: "totalBookingRequests", title: "Booking Requests", icon: ClipboardList },
  { key: "confirmedBookings", title: "Confirmed Bookings", icon: CheckCircle2 },
  { key: "completedEvents", title: "Completed Events", icon: CheckCircle2 },
  { key: "completedEventsAwaitingPayment", title: "Awaiting Payment", icon: Clock },
  { key: "totalRevenueReceived", title: "Revenue Received", icon: CreditCard, currency: true },
  { key: "successfulTransactions", title: "Successful Transactions", icon: TrendingUp },
];

const sections = [
  { key: "statuses", title: "Booking Status Distribution" },
  { key: "monthly", title: "Monthly Revenue (BDT)" },
  { key: "popular", title: "Popular Catering Packages" },
  { key: "awaiting", title: "Completed Events Awaiting Payment" },
  { key: "perManager", title: "Bookings per Manager" },
] as const;

export default function Analytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await api("/api/analytics");

      setData(result.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load analytics."
      );
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const loadRole = async () => {
      try {
        const result = await authClient.getSession();

        if (!active) return;

        const user = result.data?.user as
          | { role?: string }
          | undefined;

        setRole(user?.role || "");
      } catch {
        if (active) setRole("");
      }
    };

    loadRole();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  if (loading) {
    return (
      <section className="p-10 text-center text-zinc-400">
        <RefreshCw className="mx-auto mb-3 animate-spin text-[#d5a653]" />
        Loading dashboard analytics...
      </section>
    );
  }

  if (error || !data) {
    return (
      <section className="m-2 rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">
        <p className="text-sm text-red-400">
          {error || "No analytics data available."}
        </p>

        <button
          onClick={loadAnalytics}
          className="mt-4 text-sm font-semibold text-[#d5a653]"
        >
          Try Again
        </button>
      </section>
    );
  }

  const stats = role === "Manager" ? managerStats : adminStats;

  return (
    <section className="space-y-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
          Platform Insights
        </p>

        <h2 className="mt-3 text-2xl font-bold">
          Dashboard Analytics
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Overview of catering operations and financial activity.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          const value = data.overview?.[item.key] ?? 0;

          return (
            <div
              key={item.key}
              className="rounded-2xl border border-white/10 bg-[#151515] p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-zinc-500">
                  {item.title}
                </p>

                <Icon size={21} className="text-[#d5a653]" />
              </div>

              <p className="mt-5 text-2xl font-bold">
                {item.currency
                  ? `৳${Number(value).toLocaleString("en-BD")}`
                  : Number(value).toLocaleString("en-BD")}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {sections.map((section) => {
          if (role === "Manager" && section.key === "perManager") {
            return null;
          }

          const rows = data[section.key];

          const maximum = Math.max(
            1,
            ...rows.map((row) => Number(row.value))
          );

          return (
            <div
              key={section.key}
              className="rounded-2xl border border-white/10 bg-[#151515] p-6"
            >
              <h3 className="mb-6 font-semibold">
                {section.title}
              </h3>

              {rows.length === 0 ? (
                <p className="py-5 text-sm text-zinc-500">
                  No data available yet.
                </p>
              ) : (
                <div className="space-y-5">
                  {rows.map((row, index) => (
                    <div key={`${row._id}-${index}`}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="truncate text-zinc-400">
                          {row._id}
                        </span>

                        <span className="font-semibold text-white">
                          {section.key === "monthly"
                            ? `৳${Number(row.value).toLocaleString("en-BD")}`
                            : Number(row.value).toLocaleString("en-BD")}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-[#d5a653] transition-all duration-500"
                          style={{
                            width: `${Math.max(
                              2,
                              (Number(row.value) / maximum) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
