
"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import {
  CalendarDays,
  MapPin,
  Users,
  Package,
  RefreshCw,
  XCircle,
  Clock,
  Loader2,
  AlertCircle,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Booking {
  _id: string;
  packageSnapshot: {
    name: string;
    pricePerPerson: number;
    images?: string[];
  };
  eventType: string;
  eventDate: string;
  eventLocation: string;
  guestCount: number;
  specialRequests?: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
}

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Confirmed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  Cancelled: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
  Preparation: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "In Progress": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const formatDate = (date: string) => {
  if (!date) return "Not specified";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatCurrency = (amount: number) =>
  `৳${Number(amount || 0).toLocaleString("en-BD")}`;

export default function CustomerBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("All");

  const getHeaders = useCallback(async (): Promise<HeadersInit> => {
    const result = await authClient.token();

    if (result.error || !result.data?.token) {
      throw new Error("Authentication required. Please login again.");
    }

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${result.data.token}`,
    };
  }, []);

  const fetchBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const headers = await getHeaders();

      const response = await fetch(`${API_URL}/api/bookings/my`, {
        method: "GET",
        headers,
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load bookings.");
      }

      setBookings(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [getHeaders]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const cancelBooking = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setActionId(id);
      setError("");
      setMessage("");

      const headers = await getHeaders();

      const response = await fetch(
        `${API_URL}/api/bookings/${id}/cancel`,
        {
          method: "PATCH",
          headers,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not cancel booking.");
      }

      setMessage(result.message || "Booking cancelled successfully.");
      await fetchBookings();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setActionId(null);
    }
  };

  const filteredBookings =
    filter === "All"
      ? bookings
      : bookings.filter((booking) => booking.status === filter);

  const countByStatus = (status: string) =>
    bookings.filter((booking) => booking.status === status).length;

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
              Customer Dashboard
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              My Bookings
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Track and manage your catering event bookings.
            </p>
          </div>

          <button
            onClick={fetchBookings}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium transition hover:border-[#d5a653]/50 hover:text-[#d5a653] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Notifications */}
        {error && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
            <CheckCircle2 size={18} />
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            {
              label: "Total Bookings",
              value: bookings.length,
              color: "text-white",
            },
            {
              label: "Pending",
              value: countByStatus("Pending"),
              color: "text-amber-400",
            },
            {
              label: "Confirmed",
              value: countByStatus("Confirmed"),
              color: "text-blue-400",
            },
            {
              label: "Completed",
              value: countByStatus("Completed"),
              color: "text-emerald-400",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-[#141414] p-5"
            >
              <p className="text-sm text-zinc-500">{item.label}</p>
              <p className={`mt-2 text-3xl font-bold ${item.color}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            "All",
            "Pending",
            "Confirmed",
            "Preparation",
            "In Progress",
            "Completed",
            "Rejected",
            "Cancelled",
          ].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-lg border px-4 py-2 text-xs font-medium transition ${
                filter === status
                  ? "border-[#d5a653] bg-[#d5a653] text-black"
                  : "border-white/10 bg-[#141414] text-zinc-400 hover:border-[#d5a653]/50 hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Booking List */}
        {loading ? (
          <div className="flex min-h-60 items-center justify-center gap-3 text-zinc-400">
            <Loader2
              size={22}
              className="animate-spin text-[#d5a653]"
            />
            Loading your bookings...
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#141414] px-6 py-16 text-center">
            <ClipboardList
              size={42}
              className="mx-auto mb-4 text-zinc-600"
            />

            <h2 className="text-xl font-semibold">
              No bookings found
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              {filter === "All"
                ? "Your catering bookings will appear here."
                : `You have no ${filter.toLowerCase()} bookings.`}
            </p>

            <a
              href="/packages"
              className="mt-6 inline-flex rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e8bd72]"
            >
              Explore Packages
            </a>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredBookings.map((booking) => {
              const busy = actionId === booking._id;

              return (
                <article
                  key={booking._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]"
                >
                  <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs text-zinc-500">
                        Booking ID: {booking._id}
                      </p>

                      <h2 className="mt-2 text-xl font-semibold">
                        {booking.packageSnapshot?.name || "Catering Package"}
                      </h2>

                      <p className="mt-1 text-sm text-zinc-400">
                        {booking.eventType} Event
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full border px-3 py-1.5 text-xs font-semibold ${
                        statusStyles[booking.status] ||
                        "border-white/10 bg-white/5 text-zinc-300"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid gap-5 p-5 md:grid-cols-2 lg:grid-cols-3">
                    <div className="flex items-start gap-3">
                      <CalendarDays
                        className="mt-0.5 text-[#d5a653]"
                        size={19}
                      />
                      <div>
                        <p className="text-xs text-zinc-500">Event Date</p>
                        <p className="mt-1 text-sm font-medium">
                          {formatDate(booking.eventDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 text-[#d5a653]"
                        size={19}
                      />
                      <div>
                        <p className="text-xs text-zinc-500">
                          Event Location
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {booking.eventLocation}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Users
                        className="mt-0.5 text-[#d5a653]"
                        size={19}
                      />
                      <div>
                        <p className="text-xs text-zinc-500">Guest Count</p>
                        <p className="mt-1 text-sm font-medium">
                          {booking.guestCount} Guests
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Package
                        className="mt-0.5 text-[#d5a653]"
                        size={19}
                      />
                      <div>
                        <p className="text-xs text-zinc-500">
                          Price Per Person
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {formatCurrency(
                            booking.packageSnapshot?.pricePerPerson || 0
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 text-[#d5a653]"
                        size={19}
                      />
                      <div>
                        <p className="text-xs text-zinc-500">
                          Booking Submitted
                        </p>
                        <p className="mt-1 text-sm font-medium">
                          {formatDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-zinc-500">Total Amount</p>
                      <p className="mt-1 text-xl font-bold text-[#d5a653]">
                        {formatCurrency(booking.totalAmount)}
                      </p>
                    </div>
                  </div>

                  <div className="mx-5 mb-5 grid gap-4 rounded-xl border border-white/5 bg-black/20 p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs text-zinc-500">Payment Status</p>
                      <p className="mt-1 text-sm text-zinc-300">
                        {booking.status === "Completed" &&
                        booking.paymentStatus !== "Paid"
                          ? "Awaiting Payment"
                          : booking.paymentStatus || "Pending"}
                      </p>
                    </div>

                    {booking.specialRequests && (
                      <div className="sm:col-span-2">
                        <p className="text-xs text-zinc-500">
                          Special Requests
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-zinc-300">
                          {booking.specialRequests}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/20 p-5">
                    <p className="text-xs text-zinc-500">
                      Payment:{" "}
                      {booking.status === "Completed" &&
                      booking.paymentStatus !== "Paid"
                        ? "Awaiting Payment"
                        : booking.paymentStatus || "Pending"}
                    </p>

                    {booking.status === "Pending" && (
                      <button
                        onClick={() => cancelBooking(booking._id)}
                        disabled={busy}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:opacity-50"
                      >
                        {busy ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <XCircle size={16} />
                        )}
                        Cancel Booking
                      </button>
                    )}

                    {booking.status === "Completed" && (
                      <span className="text-sm text-emerald-400">
                        <CheckCircle2 size={16} className="mr-1 inline" />
                        Event completed
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
