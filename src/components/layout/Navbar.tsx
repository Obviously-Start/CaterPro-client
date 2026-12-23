
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Menu,
  X,
  UtensilsCrossed,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Catering Services", href: "/packages" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

interface NavbarUser {
  name?: string;
  email?: string;
  image?: string | null;
  role?: string;
}

function getDashboardPath(role?: string) {
  const normalizedRole = role
    ?.trim()
    .toLowerCase()
    .replace(/[_-]/g, " ");

  if (normalizedRole === "admin") {
    return "/dashboard/admin";
  }

  if (
    normalizedRole === "manager" ||
    normalizedRole === "catering manager"
  ) {
    return "/dashboard/manager";
  }

  return "/dashboard/customer";
}

export default function Navbar() {
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user as NavbarUser | undefined;

  const dashboardPath = getDashboardPath(user?.role);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await authClient.signOut();

      setDropdownOpen(false);
      setMobileOpen(false);

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-xl">
      <nav className="container-custom flex h-20 items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d5a653] text-black">
            <UtensilsCrossed size={22} />
          </span>

          <span className="text-2xl font-bold tracking-tight text-white">
            Cater<span className="text-[#d5a653]">Pro</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-300 transition hover:text-[#d5a653]"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Account */}
        <div className="hidden items-center gap-3 lg:flex">
          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-lg bg-white/10" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setDropdownOpen((previous) => !previous)
                }
                aria-expanded={dropdownOpen}
                aria-label="Open account menu"
                className="flex items-center gap-3 rounded-xl border border-white/10 px-3 py-2 transition hover:border-[#d5a653]/50"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "Profile"}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d5a653]/15 text-[#d5a653]">
                    <UserRound size={18} />
                  </span>
                )}

                <span className="max-w-28 truncate text-sm font-medium text-white">
                  {user.name || "My Account"}
                </span>

                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-3 w-60 rounded-xl border border-white/10 bg-[#151515] p-2 shadow-2xl">
                  <div className="border-b border-white/10 px-3 py-3">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name || "My Account"}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>

                    <p className="mt-2 text-xs font-semibold capitalize text-[#d5a653]">
                      {user.role || "Customer"}
                    </p>
                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={() => setDropdownOpen(false)}
                    className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#d5a653]"
                  >
                    <LayoutDashboard size={17} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                  >
                    <LogOut size={17} />
                    {loggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-5 py-3 text-sm font-semibold text-white transition hover:text-[#d5a653]"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="primary-button text-sm"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() =>
            setMobileOpen((previous) => !previous)
          }
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
        >
          {mobileOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111111] px-5 py-5 lg:hidden">
          <div className="container-custom flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#d5a653]"
              >
                {item.name}
              </Link>
            ))}

            <div className="my-2 border-t border-white/10" />

            {isPending ? (
              <div className="h-10 animate-pulse rounded-lg bg-white/10" />
            ) : user ? (
              <>
                <div className="flex items-center gap-3 px-3 py-3">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d5a653]/15 text-[#d5a653]">
                      <UserRound size={22} />
                    </span>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name || "My Account"}
                    </p>

                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>

                    <p className="mt-1 text-xs capitalize text-[#d5a653]">
                      {user.role || "Customer"}
                    </p>
                  </div>
                </div>

                <Link
                  href={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#d5a653]"
                >
                  <LayoutDashboard size={17} />
                  Dashboard
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex items-center gap-2 rounded-lg px-3 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                >
                  <LogOut size={17} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="secondary-button text-center"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="primary-button text-center"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}