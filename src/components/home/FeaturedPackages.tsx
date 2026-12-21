
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  UtensilsCrossed,
  Users,
} from "lucide-react";

interface CateringPackage {
  _id: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: number;
  minGuests: number;
  images: string[];
}

interface CateringCategory {
  _id: string;
  name: string;
}

export default function FeaturedPackages() {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<CateringCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPackages() {
      try {
        setLoading(true);
        setError("");

        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

        const [packageResponse, categoryResponse] = await Promise.all([
          fetch(`${apiUrl}/api/packages`, {
            signal: controller.signal,
          }),
          fetch(`${apiUrl}/api/categories`, {
            signal: controller.signal,
          }),
        ]);

        if (!packageResponse.ok) {
          throw new Error("Failed to load catering packages.");
        }

        const packageResult = await packageResponse.json();

        const categoryResult = categoryResponse.ok
          ? await categoryResponse.json()
          : { data: [] };

        if (!packageResult.success) {
          throw new Error("Unable to load catering packages.");
        }

        setPackages(
          Array.isArray(packageResult.data)
            ? packageResult.data
            : [],
        );

        setCategories(
          Array.isArray(categoryResult.data)
            ? categoryResult.data
            : [],
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPackages();

    return () => controller.abort();
  }, []);

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((category) => category._id === categoryId)?.name ||
      "Catering Package"
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-BD").format(price);
  };

  return (
    <section className="section-padding bg-[#0B0B0B]">
      <div className="container-custom">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex w-full flex-col items-center text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D5A653]/30 bg-[#D5A653]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#E8B968]">
            <UtensilsCrossed size={15} />
            Our Catering Services
          </span>

          <h2 className="w-full text-center text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Featured Catering{" "}
            <span className="text-[#E8B968]">
              Packages
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-8 text-white/60 sm:text-base">
            Explore our catering packages and find the perfect menu
            for your next special occasion.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-[#151515]"
              >
                <div className="h-56 bg-white/10" />

                <div className="space-y-4 p-6">
                  <div className="h-5 w-2/3 rounded bg-white/10" />
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-4 w-4/5 rounded bg-white/10" />
                  <div className="h-10 w-full rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-red-500/20 bg-[#151515] px-6 py-16 text-center">
            <p className="text-lg font-bold text-white">
              Unable to Load Packages
            </p>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
              {error}
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && packages.length === 0 && (
          <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#151515] px-6 py-16 text-center">

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#D5A653]/10 text-[#E8B968]">
              <UtensilsCrossed size={28} />
            </div>

            <h3 className="mt-6 text-center text-xl font-bold text-white">
              No Catering Packages Available
            </h3>

            <p className="mx-auto mt-3 max-w-md text-center text-sm leading-7 text-white/60">
              Our catering packages will appear here once they are
              available. Please check back soon.
            </p>

            <Link
              href="/packages"
              className="primary-button mt-7"
            >
              Explore Catering Services
              <ArrowRight size={18} />
            </Link>
          </div>
        )}

        {/* Package Cards */}
        {!loading && !error && packages.length > 0 && (
          <>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {packages.slice(0, 6).map((item, index) => (
                <motion.article
                  key={item._id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151515] transition-all duration-300 hover:-translate-y-2 hover:border-[#D5A653]/40"
                >
                  <div className="relative h-56 overflow-hidden bg-[#1E1E1E]">
                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#D5A653]">
                        <UtensilsCrossed size={42} />
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full border border-[#D5A653]/30 bg-black/70 px-4 py-2 text-xs font-semibold text-[#E8B968] backdrop-blur-sm">
                      {getCategoryName(item.categoryId)}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#E8B968]">
                      {item.name}
                    </h3>

                    <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-white/60">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="text-xs text-white/50">
                          Price per person
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#E8B968]">
                          ৳{formatPrice(item.pricePerPerson)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-white/65">
                        <Users
                          size={17}
                          className="text-[#D5A653]"
                        />
                        <span>{item.minGuests} Min. Guests</span>
                      </div>
                    </div>

                    <Link
                      href={`/packages/${item._id}`}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg border border-[#D5A653]/50 px-5 py-3 text-sm font-semibold text-[#E8B968] transition-all duration-300 hover:bg-[#D5A653] hover:text-[#0B0B0B]"
                    >
                      View Details
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* View All Packages */}
            <div className="mt-14 text-center">
              <Link
                href="/packages"
                className="primary-button"
              >
                View All Packages
                <ArrowRight size={19} />
              </Link>
            </div>
          </>
        )}

      </div>
    </section>
  );
}
