
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import Analytics from "@/components/Analytics";
import {
  Package,
  ClipboardList,
  Plus,
  CalendarDays,
  CreditCard,
  ArrowRight,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

const managementLinks = [
  {
    title: "Manage Packages",
    description:
      "Create, update and manage your catering packages.",
    href: "/dashboard/manager/packages",
    icon: Package,
  },
  {
    title: "Booking Requests",
    description:
      "Review customer booking requests and accept or reject quotations.",
    href: "/dashboard/manager/bookings",
    icon: ClipboardList,
  },
  {
    title: "Manage Events",
    description:
      "Track event preparation and monitor catering progress.",
    href: "/dashboard/manager/events",
    icon: CalendarDays,
  },
  {
    title: "Payment Records",
    description:
      "Monitor payment records and transaction statuses.",
    href: "/dashboard/manager/payments",
    icon: CreditCard,
  },
  {
    title: "Create Package",
    description:
      "Add a new catering package with pricing and menu items.",
    href: "/dashboard/manager/packages/new",
    icon: Plus,
  },
];

export default function ManagerDashboard() {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [loggingOut, setLoggingOut] = useState(false);

  const name = session?.user?.name?.trim() || "Manager";

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await authClient.signOut();

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Manager logout failed:", error);
      setLoggingOut(false);
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] px-4 text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#d5a653]" />
          <p className="mt-4 text-sm text-zinc-400">
            Loading management dashboard...
          </p>
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] px-4 text-white">
        <div className="max-w-md rounded-2xl border border-white/10 bg-[#151515] p-8 text-center">
          <LayoutDashboard
            size={40}
            className="mx-auto text-[#d5a653]"
          />

          <h1 className="mt-5 text-2xl font-bold">
            Login Required
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            Please log in to access the management dashboard.
          </p>

          <Link
            href="/login"
            className="primary-button mt-6 inline-flex"
          >
            Login to Continue
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
              Management Portal
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome back, {name}!
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Manage your catering business and customer events.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-red-500/40 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut size={17} />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </header>

        {/* Analytics */}
        <section className="mt-8">
          <Analytics />
        </section>

        {/* Management Links */}
        <section className="mt-12">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d5a653]">
              Business Operations
            </p>

            <h2 className="mt-2 text-2xl font-bold">
              Business Management
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Access your daily catering operations from one place.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {managementLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-[#151515] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#d5a653]/50 hover:bg-[#191714]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d5a653]/20 bg-[#d5a653]/10">
                    <Icon
                      size={25}
                      className="text-[#d5a653]"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold transition group-hover:text-[#d5a653]">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>

                  <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d5a653]">
                    Open Management
                    <ArrowRight
                      size={16}
                      className="transition duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}
