
"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Package,
  CalendarDays,
  ClipboardList,
  CreditCard,
  CheckCircle2,
  Clock,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { api } from "@/lib/api";

interface Booking {
  _id: string;
  packageSnapshot?: { name: string };
  eventDate: string;
  guestCount: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

interface Payment {
  _id: string;
  amount: number;
  status: string;
  transactionId: string;
}

export default function CustomerDashboard() {
  const [name, setName] = useState("Customer");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [session, bookingResult, paymentResult] =
        await Promise.all([
          import("@/lib/auth-client").then((m) =>
            m.authClient.getSession()
          ),
          api("/api/bookings/my"),
          api("/api/payments/my"),
        ]);

      if (session.error || !session.data?.user) {
        throw new Error("Please login to access your dashboard.");
      }

      setName(session.data.user.name || "Customer");
      setBookings(bookingResult.data || []);
      setPayments(paymentResult.data || []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const pending = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const confirmed = bookings.filter((booking) =>
    ["Confirmed", "Preparation", "In Progress"].includes(
      booking.status
    )
  ).length;

  const completed = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  const totalPaid = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0);

  const statistics = [
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
    },
    {
      title: "Pending Requests",
      value: pending,
      icon: Clock,
    },
    {
      title: "Confirmed Bookings",
      value: confirmed,
      icon: CalendarDays,
    },
    {
      title: "Completed Events",
      value: completed,
      icon: CheckCircle2,
    },
    {
      title: "Total Amount Paid",
      value: `৳${totalPaid.toLocaleString("en-BD")}`,
      icon: CreditCard,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
              Customer Portal
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome back, {name}!
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Manage your catering bookings and event progress.
            </p>
          </div>

          <button
            onClick={loadDashboard}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-[#d5a653]/50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </header>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <section className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#151515] p-5 transition hover:border-[#d5a653]/30"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs text-zinc-500">
                    {item.title}
                  </p>
                  <Icon
                    size={19}
                    className="shrink-0 text-[#d5a653]"
                  />
                </div>

                <p className="mt-5 text-2xl font-bold">
                  {loading ? "—" : item.value}
                </p>
              </div>
            );
          })}
        </section>

        <section className="mb-10 grid gap-5 md:grid-cols-3">
          <Link
            href="/packages"
            className="rounded-2xl border border-white/10 bg-[#151515] p-6 transition hover:-translate-y-1 hover:border-[#d5a653]/50"
          >
            <Package size={27} className="text-[#d5a653]" />
            <h2 className="mt-5 text-lg font-semibold">
              Browse Packages
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Explore catering packages and included menus.
            </p>
            <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#d5a653]">
              Explore Packages <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            href="/dashboard/customer/bookings"
            className="rounded-2xl border border-white/10 bg-[#151515] p-6 transition hover:-translate-y-1 hover:border-[#d5a653]/50"
          >
            <CalendarDays size={27} className="text-[#d5a653]" />
            <h2 className="mt-5 text-lg font-semibold">
              My Bookings
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Track your booking requests and event progress.
            </p>
            <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#d5a653]">
              View Bookings <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            href="/dashboard/customer/payments"
            className="rounded-2xl border border-white/10 bg-[#151515] p-6 transition hover:-translate-y-1 hover:border-[#d5a653]/50"
          >
            <CreditCard size={27} className="text-[#d5a653]" />
            <h2 className="mt-5 text-lg font-semibold">
              Payment History
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Review your successful and pending transactions.
            </p>
            <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#d5a653]">
              View Payments <ArrowRight size={16} />
            </span>
          </Link>
        </section>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5 sm:p-6">
            <div>
              <h2 className="text-lg font-bold">
                Recent Bookings
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Your latest catering requests.
              </p>
            </div>

            <Link
              href="/dashboard/customer/bookings"
              className="text-sm font-semibold text-[#d5a653] hover:text-[#edc77e]"
            >
              View All
            </Link>
          </div>

          {loading ? (
            <div className="p-12 text-center text-sm text-zinc-400">
              Loading your bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <CalendarDays
                size={35}
                className="mx-auto mb-4 text-zinc-600"
              />
              <h3 className="font-semibold">
                No Bookings Yet
              </h3>
              <p className="mt-2 text-sm text-zinc-500">
                Explore our packages to plan your next event.
              </p>
              <Link
                href="/packages"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-bold text-black"
              >
                Explore Packages <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="border-b border-white/10 bg-white/[0.02] text-zinc-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">Package</th>
                    <th className="px-5 py-4 font-medium">Event Date</th>
                    <th className="px-5 py-4 font-medium">Guests</th>
                    <th className="px-5 py-4 font-medium">Amount</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {bookings.slice(0, 5).map((booking) => (
                    <tr key={booking._id}>
                      <td className="px-5 py-4 font-medium">
                        {booking.packageSnapshot?.name || "Catering Package"}
                      </td>
                      <td className="px-5 py-4 text-zinc-400">
                        {new Date(booking.eventDate).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-5 py-4 text-zinc-400">
                        {booking.guestCount}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#d5a653]">
                        ৳{Number(booking.totalAmount).toLocaleString("en-BD")}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
                          {booking.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
