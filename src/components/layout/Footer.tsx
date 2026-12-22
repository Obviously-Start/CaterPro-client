
"use client";


import Link from "next/link";
import {
  UtensilsCrossed,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101010]">
      <div className="container-custom py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c89b55] text-black">
                <UtensilsCrossed size={21} />
              </span>

              <span className="text-2xl font-bold">
                Cater<span className="text-[#c89b55]">Pro</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Discover professional catering services and make your special
              events memorable with CaterPro.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-semibold">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition hover:text-[#c89b55]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-semibold">Get in Touch</h3>

            <p className="mb-4 text-sm leading-7 text-gray-400">
              Have questions about catering packages or bookings? Visit our
              contact page to reach our team.
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#c89b55] hover:text-[#dfb875]"
            >
              Contact Us <ArrowUpRight size={16} />
            </Link>

            <div className="mt-5 flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={17} className="text-[#c89b55]" />
              Bangladesh
            </div>
          </div>

          {/* Newsletter UI */}
          <div>
            <h3 className="mb-5 text-base font-semibold">
              Stay Connected
            </h3>

            <p className="mb-4 text-sm leading-7 text-gray-400">
              Subscribe to receive updates about CaterPro services.
            </p>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full rounded-lg border border-white/10 bg-[#1b1b1b] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#c89b55]"
              />

              <button
                type="submit"
                className="primary-button w-full text-sm"
                title="Newsletter subscription is UI only"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-2 text-xs text-gray-500">
              Newsletter subscription interface only.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © 2026 CaterPro. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Catering made simple. Events made memorable.
          </p>
        </div>
      </div>
    </footer>
  );
}
