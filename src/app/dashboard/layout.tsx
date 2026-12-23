
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";

const menus: Record<string, string[]> = {
  Customer: ["", "packages", "bookings", "payments", "profile"],
  Manager: [
    "",
    "analytics",
    "packages",
    "bookings",
    "events",
    "payments",
    "profile",
  ],
  Admin: [
    "",
    "analytics",
    "users",
    "customers",
    "managers",
    "packages",
    "categories",
    "bookings",
    "transactions",
  ],
};

type Update = {
  _id: string;
  status: string;
  packageSnapshot: {
    name: string;
  };
};

const dashboardRoutes: Record<string, string> = {
  Customer: "/dashboard/customer",
  Manager: "/dashboard/manager",
  Admin: "/dashboard/admin",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const { data, isPending } = authClient.useSession();

  const role =
    (data?.user as { role?: string } | undefined)?.role || "";

  const userId = data?.user.id;

  const [updates, setUpdates] = useState<Update[]>([]);

  const expectedRole = pathname
    .split("/")
    .filter(Boolean)[1];

  useEffect(() => {
    if (isPending) return;

    if (!userId) {
      router.replace("/login");
      return;
    }

    if (
      expectedRole &&
      ["customer", "manager", "admin"].includes(expectedRole)
    ) {
      const correctPath = dashboardRoutes[role];

      if (!correctPath) {
        router.replace("/unauthorized");
        return;
      }

      if (expectedRole !== role.toLowerCase()) {
        router.replace(correctPath);
      }
    }
  }, [isPending, userId, role, expectedRole, router]);

  useEffect(() => {
    if (!userId || role !== "Customer") return;

    let active = true;

    api("/api/bookings/my")
      .then((json) => {
        if (!active) return;

        setUpdates(
          (json.data || [])
            .filter((booking: Update) =>
              ["Confirmed", "Rejected"].includes(booking.status)
            )
            .slice(0, 3)
        );
      })
      .catch(() => {
        if (active) setUpdates([]);
      });

    return () => {
      active = false;
    };
  }, [userId, role]);

  const routeAllowed =
    !expectedRole ||
    !["customer", "manager", "admin"].includes(expectedRole) ||
    expectedRole === role.toLowerCase();

  if (isPending || !data || !routeAllowed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] text-white">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-2 border-white/10 border-t-[#d5a653]" />
          <p className="mt-4 text-sm text-zinc-400">
            Verifying dashboard access...
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="dashboard flex min-h-screen flex-col bg-[#0b0b0b] text-white md:flex-row">
      <aside className="border-b border-white/10 bg-[#111111] p-4 md:w-64 md:shrink-0 md:border-b-0 md:border-r md:p-6">
        <Link href="/" className="mb-8 block text-xl font-bold">
          Cater<span className="text-[#d5a653]">Pro</span>
        </Link>

        <div className="mb-6 border-b border-white/10 pb-5">
          <p className="truncate font-semibold">
            {data.user.name}
          </p>

          <p className="mt-1 text-sm text-zinc-500">
            {data.user.email}
          </p>

          <span className="mt-3 inline-flex rounded-full border border-[#d5a653]/20 bg-[#d5a653]/10 px-3 py-1 text-xs font-semibold text-[#d5a653]">
            {role}
          </span>
        </div>

        <nav className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible">
          {menus[role]?.map((item) => {
            const href = `/dashboard/${role.toLowerCase()}${
              item ? `/${item}` : ""
            }`;

            const active =
              pathname === href ||
              (item !== "" && pathname.startsWith(`${href}/`));

            return (
              <Link
                key={item || "overview"}
                href={href}
                className={`whitespace-nowrap rounded-lg px-4 py-3 text-sm font-medium capitalize transition ${
                  active
                    ? "bg-[#d5a653]/10 text-[#d5a653]"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item || "Overview"}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        {updates.map((update) => (
          <p
            key={update._id}
            role="status"
            className="mx-4 mt-4 rounded-lg border border-white/10 bg-[#151515] p-3 text-sm text-zinc-300 sm:mx-6"
          >
            {update.packageSnapshot?.name || "Your booking"}:
            {" "}booking {update.status.toLowerCase()}.
          </p>
        ))}

        {children}
      </div>
    </div>
  );
}
