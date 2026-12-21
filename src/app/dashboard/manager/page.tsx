
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Package,
  ClipboardList,
  Plus,
  LogOut,
  ArrowRight,
  LayoutDashboard,
} from "lucide-react";

export default function ManagerDashboard() {
  const router = useRouter();
  const [name, setName] = useState("Manager");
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

        if (user.role?.toLowerCase() !== "manager") {
          router.replace("/dashboard");
          return;
        }

        if (active) setName(user.name || "Manager");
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
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-2xl font-bold">
              Cater<span className="text-[#D5A653]">Pro</span>
            </Link>
            <p className="mt-1 text-sm text-white/50">Manager Dashboard</p>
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
            MANAGEMENT PORTAL
          </p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome back, {name}!
          </h1>
          <p className="mt-3 text-white/55">
            Manage your catering packages and customer booking requests.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          <Link
            href="/dashboard/manager/packages"
            className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60"
          >
            <Package size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">Manage Packages</h2>
            <p className="mt-2 text-sm text-white/50">
              Create, update and manage your catering packages.
            </p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">
              Manage Packages <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            href="/dashboard/manager/bookings"
            className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60"
          >
            <ClipboardList size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">Booking Requests</h2>
            <p className="mt-2 text-sm text-white/50">
              Review and accept or reject customer requests.
            </p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">
              View Requests <ArrowRight size={16} />
            </span>
          </Link>

          <Link
            href="/dashboard/manager/packages/new"
            className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60"
          >
            <Plus size={30} className="text-[#D5A653]" />
            <h2 className="mt-6 text-xl font-semibold">Add New Package</h2>
            <p className="mt-2 text-sm text-white/50">
              Add a new catering package to your collection.
            </p>
            <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">
              Create Package <ArrowRight size={16} />
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
