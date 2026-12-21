
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Package, CalendarDays, ClipboardList, LogOut, ArrowRight } from "lucide-react";

export default function CustomerDashboard() {
  const router = useRouter();
  const [name, setName] = useState("Customer");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const { data, error } = await authClient.getSession();

        if (error || !data?.user) {
          router.replace("/login");
          return;
        }

        const user = data.user as { name?: string; role?: string };

        if (user.role?.toLowerCase() !== "customer") {
          router.replace("/dashboard");
          return;
        }

        if (active) setName(user.name || "Customer");
      } catch {
        router.replace("/login");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogout() {
    await authClient.signOut();
    router.replace("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
        Loading dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-2xl font-bold">
              Cater<span className="text-[#D5A653]">Pro</span>
            </Link>
            <p className="mt-1 text-sm text-white/50">Customer Dashboard</p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-red-400 hover:text-red-400"
          >
            <LogOut size={17} /> Logout
          </button>
        </header>

        <section className="py-12">
          <p className="text-sm font-semibold tracking-widest text-[#D5A653]">
            CUSTOMER PORTAL
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome back, {name}!
          </h1>
          <p className="mt-3 text-white/55">
            Manage your catering bookings and explore packages.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <Link href="/packages" className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60">
            <Package size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">Browse Packages</h2>
            <p className="mt-2 text-sm text-white/50">Explore catering packages and menus.</p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">Explore Packages <ArrowRight size={16} /></span>
          </Link>

          <Link href="/dashboard/customer/bookings" className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60">
            <CalendarDays size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">My Bookings</h2>
            <p className="mt-2 text-sm text-white/50">View and track your booking requests.</p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">View Bookings <ArrowRight size={16} /></span>
          </Link>

          <Link href="/dashboard/customer/quotations" className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60">
            <ClipboardList size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">Quotations</h2>
            <p className="mt-2 text-sm text-white/50">Review your quotation details.</p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">View Quotations <ArrowRight size={16} /></span>
          </Link>
        </section>
      </div>
    </main>
  );
}
