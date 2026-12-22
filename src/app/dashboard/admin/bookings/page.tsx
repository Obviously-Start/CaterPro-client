
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Search,
  RefreshCw,
  CalendarDays,
  MapPin,
  Users,
  Eye,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const BOOKING_STATUSES = [
  "Pending",
  "Confirmed",
  "Rejected",
  "Cancelled",
  "Preparation",
  "In Progress",
  "Completed",
];

interface Booking {
  _id: string;
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
  guestCount?: number;
  totalAmount?: number;
  status: string;
  paymentStatus?: string;
  specialRequests?: string;
  customerId?: string;
  managerId?: string;
  packageSnapshot?: {
    name?: string;
    pricePerPerson?: number;
  };
  createdAt?: string;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
}

export default function AdminBookingsPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] =
    useState<Booking | null>(null);

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    limit: 10,
  });

  const getToken = async () => {
    const result = await authClient.token();

    if (result.error || !result.data?.token) {
      throw new Error("Authentication required. Please login again.");
    }

    return result.data.token;
  };

  const loadBookings = useCallback(
    async (page = 1) => {
      try {
        setLoading(true);
        setError("");

        const token = await getToken();

        const params = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (status !== "all") {
          params.set("status", status);
        }

        const response = await fetch(
          `${API_URL}/api/admin/management/bookings?${params}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Failed to load bookings."
          );
        }

        setBookings(result.data || []);

        setPagination(
          result.pagination || {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            limit: 10,
          }
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    },
    [search, status]
  );

  useEffect(() => {
    let mounted = true;

    const checkAdmin = async () => {
      try {
        const session = await authClient.getSession();

        if (!mounted) return;

        const user = session.data?.user as
          | { role?: string }
          | undefined;

        if (!user) {
          router.replace("/login");
          return;
        }

        if (user.role?.toLowerCase() !== "admin") {
          router.replace("/dashboard");
          return;
        }

        await loadBookings(1);
      } catch {
        if (mounted) router.replace("/login");
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
    };
  }, [router, loadBookings]);

  const openBookingDetails = async (id: string) => {
    try {
      setError("");

      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/admin/management/bookings/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load booking details."
        );
      }

      setSelectedBooking(result.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load booking details."
      );
    }
  };

  const getStatusStyle = (value: string) => {
    switch (value) {
      case "Completed":
      case "Confirmed":
        return "border-green-500/20 bg-green-500/10 text-green-400";

      case "Rejected":
      case "Cancelled":
        return "border-red-500/20 bg-red-500/10 text-red-400";

      case "Pending":
        return "border-yellow-500/20 bg-yellow-500/10 text-yellow-400";

      default:
        return "border-blue-500/20 bg-blue-500/10 text-blue-400";
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#D5A653]">
              Administration
            </p>

            <h1 className="text-3xl font-bold sm:text-4xl">
              Booking Management
            </h1>

            <p className="mt-2 text-gray-400">
              Monitor customer bookings and event information.
            </p>
          </div>

          <button
            onClick={() => loadBookings(pagination.currentPage)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#171717] px-5 py-3 text-sm font-semibold transition hover:border-[#D5A653]/50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#151515] p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-400">
                Total Bookings
              </p>
              <ClipboardList className="text-[#D5A653]" />
            </div>
            <p className="text-3xl font-bold">
              {pagination.totalItems}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#151515] p-6">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-400">
                Bookings on This Page
              </p>
              <CalendarDays className="text-[#D5A653]" />
            </div>
            <p className="text-3xl font-bold">
              {bookings.length}
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            loadBookings(1);
          }}
          className="mb-6 grid gap-4 rounded-xl border border-white/10 bg-[#151515] p-5 md:grid-cols-[1fr_240px_auto]"
        >
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bookings..."
              className="w-full rounded-lg border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#D5A653]"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#D5A653]"
          >
            <option value="all">All Booking Statuses</option>
            {BOOKING_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="rounded-lg bg-[#D5A653] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#EBC47C]"
          >
            Search
          </button>
        </form>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Booking List */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-lg font-bold">
              All Customer Bookings
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              {pagination.totalItems} bookings found
            </p>
          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-400">
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-16 text-center">
              <ClipboardList
                size={40}
                className="mx-auto mb-4 text-gray-600"
              />
              <h3 className="font-semibold">No bookings found</h3>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or status filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="border-b border-white/10 bg-[#1B1B1B] text-gray-400">
                  <tr>
                    <th className="px-6 py-4 font-medium">
                      Package / Event
                    </th>
                    <th className="px-6 py-4 font-medium">
                      Event Date
                    </th>
                    <th className="px-6 py-4 font-medium">
                      Guests
                    </th>
                    <th className="px-6 py-4 font-medium">
                      Total Amount
                    </th>
                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right font-medium">
                      Details
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="transition hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold">
                          {booking.packageSnapshot?.name || "Catering Package"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {booking.eventType || "Event"}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          ID: {booking._id}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-gray-400">
                        {booking.eventDate
                          ? new Date(
                              booking.eventDate
                            ).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-6 py-5">
                        <span className="inline-flex items-center gap-2 text-gray-300">
                          <Users size={15} />
                          {booking.guestCount ?? "—"}
                        </span>
                      </td>

                      <td className="px-6 py-5 font-semibold text-[#D5A653]">
                        ৳
                        {(booking.totalAmount ?? 0).toLocaleString()}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <button
                          onClick={() =>
                            openBookingDetails(booking._id)
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-[#D5A653]/30 px-3 py-2 text-xs font-semibold text-[#D5A653] transition hover:bg-[#D5A653] hover:text-black"
                        >
                          <Eye size={15} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && bookings.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-5 sm:flex-row">
              <p className="text-sm text-gray-400">
                Page {pagination.currentPage} of{" "}
                {pagination.totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    loadBookings(pagination.currentPage - 1)
                  }
                  disabled={pagination.currentPage <= 1}
                  className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={() =>
                    loadBookings(pagination.currentPage + 1)
                  }
                  disabled={
                    pagination.currentPage >= pagination.totalPages
                  }
                  className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4"
            onClick={() => setSelectedBooking(null)}
          >
            <div
              className="my-8 w-full max-w-2xl rounded-xl border border-white/10 bg-[#171717] p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D5A653]">
                    Booking Information
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">
                    Booking Details
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="rounded-lg border border-white/10 px-3 py-2 text-gray-400 hover:text-white"
                >
                  Close
                </button>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  {
                    label: "Package",
                    value:
                      selectedBooking.packageSnapshot?.name || "—",
                  },
                  {
                    label: "Event Type",
                    value: selectedBooking.eventType || "—",
                  },
                  {
                    label: "Event Date",
                    value: selectedBooking.eventDate
                      ? new Date(
                          selectedBooking.eventDate
                        ).toLocaleDateString()
                      : "—",
                  },
                  {
                    label: "Guest Count",
                    value: selectedBooking.guestCount ?? "—",
                  },
                  {
                    label: "Event Location",
                    value: selectedBooking.eventLocation || "—",
                  },
                  {
                    label: "Total Amount",
                    value: `৳${(
                      selectedBooking.totalAmount ?? 0
                    ).toLocaleString()}`,
                  },
                  {
                    label: "Booking Status",
                    value: selectedBooking.status,
                  },
                  {
                    label: "Payment Status",
                    value: selectedBooking.paymentStatus || "—",
                  },
                  {
                    label: "Customer ID",
                    value: selectedBooking.customerId || "—",
                  },
                  {
                    label: "Manager ID",
                    value: selectedBooking.managerId || "—",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/10 bg-[#101010] p-4"
                  >
                    <p className="mb-2 text-xs text-gray-500">
                      {item.label}
                    </p>
                    <p className="break-words text-sm font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {selectedBooking.specialRequests && (
                <div className="mt-5 rounded-lg border border-white/10 bg-[#101010] p-4">
                  <p className="mb-2 text-xs text-gray-500">
                    Special Requests
                  </p>
                  <p className="text-sm leading-7 text-gray-300">
                    {selectedBooking.specialRequests}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
