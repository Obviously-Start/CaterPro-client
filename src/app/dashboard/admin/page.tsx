
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Users,
  Package,
  ClipboardList,
  ShieldCheck,
  LogOut,
  ArrowRight,
  Settings,
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [name, setName] = useState("Admin");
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

        if (user.role?.toLowerCase() !== "admin") {
          router.replace("/dashboard");
          return;
        }

        if (active) setName(user.name || "Admin");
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

  const adminLinks = [
    {
      title: "User Management",
      description: "Manage platform users and their roles.",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      title: "Package Management",
      description: "Monitor and manage catering packages.",
      href: "/dashboard/admin/packages",
      icon: Package,
    },
    {
      title: "Booking Management",
      description: "Review and monitor customer bookings.",
      href: "/dashboard/admin/bookings",
      icon: ClipboardList,
    },
    {
      title: "Platform Settings",
      description: "Access platform administration settings.",
      href: "/dashboard/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <Link href="/" className="text-2xl font-bold">
              Cater<span className="text-[#D5A653]">Pro</span>
            </Link>
            <p className="mt-1 text-sm text-white/50">Admin Dashboard</p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm hover:border-red-400 hover:text-red-400"
          >
            <LogOut size={17} /> Logout
          </button>
        </header>

        <section className="py-12">
          <div className="flex items-center gap-3">
            <ShieldCheck size={25} className="text-[#D5A653]" />
            <p className="text-sm font-semibold tracking-widest text-[#D5A653]">
              ADMINISTRATION PORTAL
            </p>
          </div>

          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
            Welcome back, {name}!
          </h1>

          <p className="mt-3 text-white/55">
            Manage users, catering packages and booking activities across CaterPro.
          </p>
        </section>

        <section className="grid gap-5 sm:grid-cols-2">
          {adminLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#D5A653]/60"
              >
                <Icon size={30} className="text-[#D5A653]" />
                <h2 className="mt-6 text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-white/50">
                  {item.description}
                </p>
                <span className="mt-6 flex items-center gap-2 text-sm text-[#D5A653]">
                  Open Management <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
