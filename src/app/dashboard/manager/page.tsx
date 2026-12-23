
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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
} from "lucide-react";

export default function ManagerDashboard() {
  const router = useRouter();
  const { data } = authClient.useSession();

  const name = data?.user.name || "Manager";

  const handleLogout = async () => {
    await authClient.signOut();
    router.replace("/");
    router.refresh();
  };

  const links = [
    {
      title: "Manage Packages",
      description: "Create, update and manage catering packages.",
      href: "/dashboard/manager/packages",
      icon: Package,
    },
    {
      title: "Booking Requests",
      description: "Review customer requests and make decisions.",
      href: "/dashboard/manager/bookings",
      icon: ClipboardList,
    },
    {
      title: "Manage Events",
      description: "Track preparation and event progress.",
      href: "/dashboard/manager/events",
      icon: CalendarDays,
    },
    {
      title: "Payment Records",
      description: "Monitor successful and pending payments.",
      href: "/dashboard/manager/payments",
      icon: CreditCard,
    },
    {
      title: "Create Package",
      description: "Publish a new catering package.",
      href: "/dashboard/manager/packages/new",
      icon: Plus,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0b0b0b] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-7">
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
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-red-500/40 hover:text-red-400"
          >
            <LogOut size={17} />
            Logout
          </button>
        </header>

        <section className="mt-8">
          <Analytics />
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Business Management
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Access your daily catering operations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {links.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-[#151515] p-6 transition hover:-translate-y-1 hover:border-[#d5a653]/50"
                >
                  <Icon
                    size={28}
                    className="text-[#d5a653]"
                  />

                  <h3 className="mt-5 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>

                  <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#d5a653]">
                    Open Management
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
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
