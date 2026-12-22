
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  ShieldCheck,
  User,
  Mail,
  LockKeyhole,
  Users,
  Package,
  ClipboardList,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

interface AdminProfile {
  name: string;
  email: string;
  role: string;
  image?: string;
  emailVerified?: boolean;
}

export default function AdminSettingsPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      try {
        const session = await authClient.getSession();

        if (!mounted) return;

        const user = session.data?.user as
          | {
              name?: string;
              email?: string;
              role?: string;
              image?: string;
              emailVerified?: boolean;
            }
          | undefined;

        if (!user) {
          router.replace("/login");
          return;
        }

        if (user.role?.toLowerCase() !== "admin") {
          router.replace("/dashboard");
          return;
        }

        setProfile({
          name: user.name || "Administrator",
          email: user.email || "",
          role: user.role,
          image: user.image,
          emailVerified: user.emailVerified,
        });
      } catch {
        if (mounted) router.replace("/login");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-gray-400">
        Loading admin settings...
      </main>
    );
  }

  if (!profile) return null;

  const managementLinks = [
    {
      title: "User Management",
      description: "View and manage registered user accounts.",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      title: "Package Overview",
      description: "Explore all available catering packages.",
      href: "/dashboard/admin/packages",
      icon: Package,
    },
    {
      title: "Booking Management",
      description: "Monitor customer bookings and event information.",
      href: "/dashboard/admin/bookings",
      icon: ClipboardList,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#D5A653]">
            Administration
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Admin Settings
          </h1>

          <p className="mt-2 text-gray-400">
            View your administrator account and management settings.
          </p>
        </div>

        {/* Account Information */}
        <section className="mb-8 rounded-xl border border-white/10 bg-[#151515] p-6 sm:p-8">
          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
              <User size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Account Information</h2>
              <p className="mt-1 text-sm text-gray-400">
                Your administrator account details.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.name}
                className="h-20 w-20 rounded-full border-2 border-[#D5A653]/40 object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#D5A653]/40 bg-[#D5A653]/10 text-2xl font-bold text-[#D5A653]">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            )}

            <div>
              <h3 className="text-xl font-bold">{profile.name}</h3>
              <p className="mt-1 text-sm text-gray-400">
                {profile.email}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-400">
                <ShieldCheck size={14} />
                Administrator
              </span>
            </div>
          </div>

          <div className="grid gap-5 pt-7 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#101010] p-5">
              <div className="mb-3 flex items-center gap-2 text-gray-400">
                <Mail size={17} />
                <span className="text-sm">Email Address</span>
              </div>

              <p className="break-all font-semibold">{profile.email}</p>

              <div className="mt-3 flex items-center gap-2 text-xs">
                {profile.emailVerified ? (
                  <>
                    <CheckCircle2 size={15} className="text-green-400" />
                    <span className="text-green-400">Verified</span>
                  </>
                ) : (
                  <span className="text-yellow-400">
                    Verification status unavailable or unverified
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#101010] p-5">
              <div className="mb-3 flex items-center gap-2 text-gray-400">
                <ShieldCheck size={17} />
                <span className="text-sm">Account Role</span>
              </div>

              <p className="font-semibold">{profile.role}</p>

              <p className="mt-3 text-xs text-green-400">
                Administrator access
              </p>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="mb-8 rounded-xl border border-white/10 bg-[#151515] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
              <LockKeyhole size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Security Information</h2>
              <p className="mt-1 text-sm text-gray-400">
                Information about your authenticated session.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-lg border border-green-500/20 bg-green-500/5 p-5">
            <ShieldCheck
              size={24}
              className="shrink-0 text-green-400"
            />

            <div>
              <h3 className="font-semibold text-green-400">
                Protected Administrator Account
              </h3>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                Your administrator dashboard is protected by the
                application's authentication and role-based access
                control system. Only authorized administrators should
                access administrative features.
              </p>
            </div>
          </div>
        </section>

        {/* Management Links */}
        <section className="rounded-xl border border-white/10 bg-[#151515] p-6 sm:p-8">
          <div className="mb-7">
            <h2 className="text-xl font-bold">Management Shortcuts</h2>
            <p className="mt-2 text-sm text-gray-400">
              Quickly access your main administration sections.
            </p>
          </div>

          <div className="space-y-4">
            {managementLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-[#101010] p-5 transition hover:border-[#D5A653]/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="mt-1 text-sm text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={19}
                    className="shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-[#D5A653]"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
