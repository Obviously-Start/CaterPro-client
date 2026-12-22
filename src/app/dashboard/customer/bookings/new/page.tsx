
"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Users,
  Loader2,
  ArrowLeft,
  Send,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface CateringPackage {
  _id: string;
  name: string;
  description: string;
  pricePerPerson: number;
  minGuests: number;
  maxGuests: number;
  images: string[];
}

const eventTypes = [
  "Wedding",
  "Corporate",
  "Birthday",
  "Outdoor",
  "Family",
  "Other",
];

function getTodayLocal() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function NewBookingPage() {
  const router = useRouter();

  const [packageId, setPackageId] = useState("");
  const [packageData, setPackageData] =
    useState<CateringPackage | null>(null);

  const [eventType, setEventType] = useState("Wedding");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get(
      "packageId"
    );

    if (!id) {
      setError("Please select a catering package first.");
      setLoading(false);
      return;
    }

    setPackageId(id);

    const fetchPackage = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/packages/${id}`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load package."
          );
        }

        setPackageData(result.data);
        setGuestCount(String(result.data.minGuests));
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load package details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!packageData || !packageId) {
      setError("Please select a valid package.");
      return;
    }

    if (!eventDate || eventDate <= getTodayLocal()) {
      setError("Please select a future event date.");
      return;
    }

    const guests = Number(guestCount);

    if (
      !Number.isInteger(guests) ||
      guests < packageData.minGuests ||
      guests > packageData.maxGuests
    ) {
      setError(
        `Guest count must be between ${packageData.minGuests} and ${packageData.maxGuests}.`
      );
      return;
    }

    if (
      eventLocation.trim().length < 5 ||
      eventLocation.trim().length > 300
    ) {
      setError("Event location must be between 5 and 300 characters.");
      return;
    }

    if (specialRequests.trim().length > 1000) {
      setError("Special requests cannot exceed 1000 characters.");
      return;
    }

    try {
      setSubmitting(true);

      const tokenResult = await authClient.token();

      if (tokenResult.error || !tokenResult.data?.token) {
        throw new Error("Please login again to submit your booking.");
      }

      const response = await fetch(`${API_URL}/api/bookings/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenResult.data.token}`,
        },
        body: JSON.stringify({
          packageId,
          eventType,
          eventDate,
          eventLocation: eventLocation.trim(),
          guestCount: guests,
          specialRequests: specialRequests.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Booking submission failed."
        );
      }

      setSuccess("Your booking request has been submitted successfully.");

      setTimeout(() => {
        router.push("/dashboard/customer/bookings");
      }, 1200);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] text-zinc-400">
        <Loader2 className="mr-3 animate-spin text-[#d5a653]" />
        Loading booking form...
      </main>
    );
  }

  if (!packageData) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b0b0b] px-5 text-center text-white">
        <AlertCircle size={45} className="mb-4 text-red-400" />
        <h1 className="text-2xl font-bold">Package Not Available</h1>
        <p className="mt-3 text-sm text-zinc-400">{error}</p>
        <Link
          href="/packages"
          className="mt-6 rounded-lg bg-[#d5a653] px-6 py-3 font-semibold text-black"
        >
          Browse Packages
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href={`/packages/${packageId}`}
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#d5a653]"
        >
          <ArrowLeft size={17} />
          Back to Package
        </Link>

        <div className="mb-10 mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
            Booking Request
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Plan Your Event
          </h1>
          <p className="mt-3 text-sm leading-7 text-zinc-400">
            Share your event details and submit your catering request.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px]">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#141414] p-5 sm:p-8"
          >
            <h2 className="mb-7 text-xl font-semibold">
              Event Information
            </h2>

            {error && (
              <div className="mb-6 flex gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-300">
                <AlertCircle size={19} className="shrink-0" />
                {error}
              </div>
            )}

            {success && (
              <div className="mb-6 flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-sm text-emerald-300">
                <CheckCircle2 size={19} className="shrink-0" />
                {success}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Event Type
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="form-input"
                  required
                >
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <CalendarDays size={16} className="text-[#d5a653]" />
                  Event Date
                </label>
                <input
                  type="date"
                  min={getTodayLocal()}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <MapPin size={16} className="text-[#d5a653]" />
                  Event Location
                </label>
                <textarea
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="Enter your complete event venue and address..."
                  rows={3}
                  minLength={5}
                  maxLength={300}
                  className="form-input resize-none"
                  required
                />
                <p className="mt-1 text-right text-xs text-zinc-500">
                  {eventLocation.length}/300
                </p>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <Users size={16} className="text-[#d5a653]" />
                  Number of Guests
                </label>
                <input
                  type="number"
                  min={packageData.minGuests}
                  max={packageData.maxGuests}
                  step={1}
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="form-input"
                  required
                />
                <p className="mt-2 text-xs text-zinc-500">
                  This package supports {packageData.minGuests}–
                  {packageData.maxGuests} guests.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Tell us about dietary preferences or other special requirements..."
                  rows={4}
                  maxLength={1000}
                  className="form-input resize-none"
                />
                <p className="mt-1 text-right text-xs text-zinc-500">
                  {specialRequests.length}/1000
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || Boolean(success)}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#d5a653] px-6 py-4 font-bold text-black transition hover:bg-[#e8bd72] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Submitting Request...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit Booking Request
                </>
              )}
            </button>
          </form>

          {/* Package Summary */}
          <aside className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]">
            {packageData.images?.[0] && (
              <img
                src={packageData.images[0]}
                alt={packageData.name}
                className="aspect-[16/10] w-full object-cover"
              />
            )}

            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#d5a653]">
                Selected Package
              </p>

              <h2 className="mt-3 text-xl font-bold">
                {packageData.name}
              </h2>

              <p className="mt-3 text-sm leading-6 text-zinc-400">
                {packageData.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs text-zinc-500">
                  Price Per Person
                </p>
                <p className="mt-1 text-3xl font-bold text-[#d5a653]">
                  ৳{packageData.pricePerPerson.toLocaleString("en-BD")}
                </p>
              </div>

              <div className="mt-5 space-y-3 text-sm text-zinc-400">
                <p className="flex justify-between gap-3">
                  <span>Minimum Guests</span>
                  <span className="font-semibold text-white">
                    {packageData.minGuests}
                  </span>
                </p>
                <p className="flex justify-between gap-3">
                  <span>Maximum Guests</span>
                  <span className="font-semibold text-white">
                    {packageData.maxGuests}
                  </span>
                </p>
              </div>

              <p className="mt-6 rounded-lg border border-[#d5a653]/20 bg-[#d5a653]/5 p-4 text-xs leading-6 text-zinc-400">
                Your final booking amount will be calculated by the
                server using the package price and confirmed guest count.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
