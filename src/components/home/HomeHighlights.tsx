
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  HeartHandshake,
  BadgeCheck,
  Wallet,
  CalendarCheck,
  ShieldCheck,
  ArrowRight,
  UtensilsCrossed,
  Building2,
  PartyPopper,
  Trees,
  Users,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Category {
  _id: string;
  name: string;
  description?: string;
  image?: string;
}

const categoryIcons = [
  HeartHandshake,
  Building2,
  PartyPopper,
  Trees,
  Users,
];

const benefits = [
  {
    title: "Verified Catering Partners",
    description:
      "Discover catering businesses authorized to manage services on CaterPro.",
    icon: BadgeCheck,
  },
  {
    title: "Flexible Catering Packages",
    description:
      "Explore different menus and packages for your event requirements.",
    icon: UtensilsCrossed,
  },
  {
    title: "Transparent Pricing",
    description:
      "See fixed per-person prices and calculate your event cost clearly.",
    icon: Wallet,
  },
  {
    title: "Easy Booking Management",
    description:
      "Submit requests and follow your event progress from one dashboard.",
    icon: CalendarCheck,
  },
  {
    title: "Secure Online Payments",
    description:
      "Complete your full payment securely after the catering service.",
    icon: ShieldCheck,
  },
];

export default function HomeHighlights() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const loadCategories = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/categories`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        const result = await response.json();

        if (response.ok && result.success) {
          const items = Array.isArray(result.data)
            ? result.data
            : result.data?.categories || [];

          setCategories(items.slice(0, 5));
        }
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          setCategories([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => controller.abort();
  }, []);

  return (
    <>
      {/* Popular Catering Categories */}
      <section className="bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d5a653]">
              Explore By Occasion
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Popular Catering Categories
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
              Find catering packages designed for celebrations,
              professional events and special gatherings.
            </p>
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="h-48 animate-pulse rounded-2xl border border-white/10 bg-white/5"
                />
              ))}
            </div>
          ) : categories.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {categories.map((category, index) => {
                const Icon =
                  categoryIcons[index % categoryIcons.length];

                return (
                  <motion.div
                    key={category._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Link
                      href="/packages"
                      className="group flex h-full min-h-48 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#171613] p-6 text-center transition hover:-translate-y-1 hover:border-[#d5a653]/50"
                    >
                      {category.image ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                          className="mb-4 h-16 w-16 rounded-xl object-cover"
                        />
                      ) : (
                        <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#d5a653]/10 text-[#d5a653] transition group-hover:bg-[#d5a653] group-hover:text-black">
                          <Icon size={29} />
                        </span>
                      )}

                      <h3 className="font-semibold text-white transition group-hover:text-[#d5a653]">
                        {category.name}
                      </h3>

                      {category.description && (
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-500">
                          {category.description}
                        </p>
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#171613] p-10 text-center">
              <p className="text-sm text-zinc-400">
                Catering categories will appear here when available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose CaterPro */}
      <section className="bg-[#0b0b0b] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d5a653]">
              The CaterPro Advantage
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Why Choose <span className="text-[#d5a653]">CaterPro?</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
              Everything you need to discover, compare and manage
              professional catering services.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  className="rounded-2xl border border-white/10 bg-[#151515] p-7 transition hover:border-[#d5a653]/40"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
                    <Icon size={24} />
                  </span>

                  <h3 className="mt-6 text-lg font-semibold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Catering Partner CTA */}
      <section className="bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#d5a653]/20 bg-[#17140f] px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d5a653]/10 text-[#d5a653]">
            <Building2 size={28} />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#d5a653]">
            Grow Your Catering Business
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl">
            Become a Catering Partner with CaterPro
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-zinc-400">
            Connect with customers, manage your catering packages
            and organize event bookings through one platform.
            Manager access requires Admin authorization.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-[#d5a653] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#edc77e]"
          >
            Join CaterPro
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
