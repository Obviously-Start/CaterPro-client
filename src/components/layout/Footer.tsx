
"use client";

import Link from "next/link";
import {
  UtensilsCrossed,
  MapPin,
  ArrowUpRight,
  Mail,
  Phone,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Catering Services", href: "/packages" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "CaterPro Assistant", href: "/assistant" },
];

const contactEmail =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@caterpro.com";

const contactPhone =
  process.env.NEXT_PUBLIC_CONTACT_PHONE || "+880 1234567890";

const socialLinks = [
  {
    label: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
  },
  {
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  },
  {
    label: "X",
    href: process.env.NEXT_PUBLIC_X_URL,
  },
].filter(
  (item) =>
    item.href &&
    /^https?:\/\//i.test(item.href)
);

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V21h3.4z" />
      </svg>
    );
  }

  if (name === "Instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  return (
    <span className="text-lg font-bold" aria-hidden="true">
      𝕏
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101010] text-white">
      <div className="container-custom py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d5a653] text-black">
                <UtensilsCrossed size={21} />
              </span>

              <span className="text-2xl font-bold">
                Cater<span className="text-[#d5a653]">Pro</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Discover professional catering services and make
              your special events memorable with CaterPro.
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-[#d5a653] hover:text-[#d5a653]"
                  >
                    <SocialIcon name={item.label} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 transition hover:text-[#d5a653]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-semibold">
              Contact Information
            </h3>

            <div className="space-y-4 text-sm text-gray-400">
              <p className="flex items-center gap-3">
                <MapPin
                  size={17}
                  className="shrink-0 text-[#d5a653]"
                />
                Bangladesh
              </p>

              {contactEmail ? (
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-3 break-all transition hover:text-[#d5a653]"
                >
                  <Mail
                    size={17}
                    className="shrink-0 text-[#d5a653]"
                  />
                  {contactEmail}
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="flex items-center gap-3 transition hover:text-[#d5a653]"
                >
                  <Mail
                    size={17}
                    className="text-[#d5a653]"
                  />
                  Contact our team
                </Link>
              )}

              {contactPhone && (
                <a
                  href={`tel:${contactPhone}`}
                  className="flex items-center gap-3 transition hover:text-[#d5a653]"
                >
                  <Phone
                    size={17}
                    className="shrink-0 text-[#d5a653]"
                  />
                  {contactPhone}
                </a>
              )}
            </div>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#d5a653] transition hover:text-[#edc77e]"
            >
              Contact Us
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Newsletter */}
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
                required
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full rounded-lg border border-white/10 bg-[#1b1b1b] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-[#d5a653]"
              />

              <button
                type="submit"
                className="primary-button w-full text-sm"
                title="Newsletter subscription is UI only"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-3 text-xs text-gray-500">
              Newsletter subscription interface only.
            </p>
          </div>
        </div>

        {/* Copyright */}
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
