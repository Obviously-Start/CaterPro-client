
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  UtensilsCrossed,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  UserRound,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Catering Services", href: "/packages" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

 
  const user = null;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/95 backdrop-blur-xl">
      <nav className="container-custom flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c89b55] text-black">
            <UtensilsCrossed size={22} />
          </span>

          <span className="text-2xl font-bold tracking-tight">
            Cater<span className="text-[#c89b55]">Pro</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-300 transition hover:text-[#c89b55]"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2"
              >
                <UserRound size={19} />
                <span className="text-sm">My Account</span>
                <ChevronDown size={16} />
              </button>

              <div className="invisible absolute right-0 top-full mt-2 w-48 rounded-xl border border-white/10 bg-[#151515] p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <Link
                  href="/dashboard/customer"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/5"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                <button
                  type="button"
                  disabled
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-400"
                  title="Logout will be connected with BetterAuth"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-lg px-5 py-3 text-sm font-semibold transition hover:text-[#c89b55]"
              >
                Login
              </Link>

              <Link href="/register" className="primary-button text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((previous) => !previous)}
          className="rounded-lg border border-white/10 p-2 lg:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111111] px-5 py-5 lg:hidden">
          <div className="container-custom flex flex-col gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5 hover:text-[#c89b55]"
              >
                {item.name}
              </Link>
            ))}

            <div className="my-2 border-t border-white/10" />

            {user ? (
              <Link
                href="/dashboard/customer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm hover:bg-white/5"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="secondary-button"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="primary-button"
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
