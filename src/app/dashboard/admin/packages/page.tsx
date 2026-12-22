
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Package,
  Search,
  RefreshCw,
  ArrowRight,
  Users,
  Utensils,
  Tag,
  IndianRupee,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface CateringPackage {
  _id: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: number;
  minGuests: number;
  maxGuests: number;
  images: string[];
  menuItems: {
    name: string;
    description?: string;
    category: string;
    image?: string;
  }[];
  isActive: boolean;
  createdAt?: string;
}

interface Category {
  _id: string;
  name: string;
}

export default function AdminPackagesPage() {
  const router = useRouter();

  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const [packageResponse, categoryResponse] = await Promise.all([
        fetch(`${API_URL}/api/packages`, { cache: "no-store" }),
        fetch(`${API_URL}/api/categories`, { cache: "no-store" }),
      ]);

      const packageResult = await packageResponse.json();
      const categoryResult = await categoryResponse.json();

      if (!packageResponse.ok || !packageResult.success) {
        throw new Error(
          packageResult.message || "Failed to load packages."
        );
      }

      if (!categoryResponse.ok || !categoryResult.success) {
        throw new Error(
          categoryResult.message || "Failed to load categories."
        );
      }

      setPackages(packageResult.data || []);

      const categoryData = categoryResult.data;
      setCategories(
        Array.isArray(categoryData)
          ? categoryData
          : categoryData?.categories || []
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const checkAdmin = async () => {
      try {
        const session = await authClient.getSession();

        if (!mounted) return;

        const user = session.data?.user as
          | { role?: string }
          | undefined;

        if (!user) {
          router.replace("/login");
          return;
        }

        if (user.role?.toLowerCase() !== "admin") {
          router.replace("/dashboard");
          return;
        }

        await loadPackages();
      } catch {
        if (mounted) router.replace("/login");
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
    };
  }, [router]);

  const filteredPackages = useMemo(() => {
    return packages.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || item.categoryId === category;

      return matchesSearch && matchesCategory;
    });
  }, [packages, search, category]);

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((item) => item._id === categoryId)?.name ||
      "Uncategorized"
    );
  };

  const totalMenuItems = packages.reduce(
    (total, item) => total + (item.menuItems?.length || 0),
    0
  );

  const averagePrice =
    packages.length > 0
      ? Math.round(
          packages.reduce(
            (total, item) => total + item.pricePerPerson,
            0
          ) / packages.length
        )
      : 0;

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#D5A653]">
              Administration
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">
              All Catering Packages
            </h1>
            <p className="mt-2 text-gray-400">
              Overview of catering packages available on CaterPro.
            </p>
          </div>

          <button
            onClick={loadPackages}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#171717] px-5 py-3 text-sm font-semibold transition hover:border-[#D5A653]/50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading ? "animate-spin" : ""}
            />
            Refresh Packages
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Packages",
              value: packages.length,
              icon: Package,
            },
            {
              title: "Categories",
              value: categories.length,
              icon: Tag,
            },
            {
              title: "Menu Items",
              value: totalMenuItems,
              icon: Utensils,
            },
            {
              title: "Average Price / Person",
              value: `৳${averagePrice.toLocaleString()}`,
              icon: IndianRupee,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-[#151515] p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm text-gray-400">{item.title}</p>
                  <Icon size={21} className="text-[#D5A653]" />
                </div>
                <p className="text-3xl font-bold">{item.value}</p>
              </div>
            );
          })}
        </div>

        {/* Search and Filter */}
        <div className="mb-6 grid gap-4 rounded-xl border border-white/10 bg-[#151515] p-5 md:grid-cols-[1fr_250px]">
          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search packages..."
              className="w-full rounded-lg border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#D5A653]"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#D5A653]"
          >
            <option value="all">All Categories</option>
            {categories.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Packages */}
        {loading ? (
          <div className="rounded-xl border border-white/10 bg-[#151515] p-16 text-center text-gray-400">
            Loading packages...
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#151515] p-16 text-center">
            <Package
              size={40}
              className="mx-auto mb-4 text-gray-600"
            />
            <h3 className="text-lg font-semibold">
              No packages found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try another search or category.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">Package Directory</h2>
              <span className="text-sm text-gray-400">
                {filteredPackages.length} packages found
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredPackages.map((item) => (
                <article
                  key={item._id}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#151515] transition hover:-translate-y-1 hover:border-[#D5A653]/40"
                >
                  <div className="relative h-52 bg-[#222]">
                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package
                          size={45}
                          className="text-gray-600"
                        />
                      </div>
                    )}

                    <span
                      className={`absolute right-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold ${
                        item.isActive
                          ? "border-green-500/20 bg-green-500/10 text-green-400"
                          : "border-red-500/20 bg-red-500/10 text-red-400"
                      }`}
                    >
                      {item.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#D5A653]">
                      {getCategoryName(item.categoryId)}
                    </p>

                    <h3 className="mb-3 text-xl font-bold">
                      {item.name}
                    </h3>

                    <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-400">
                      {item.description}
                    </p>

                    <div className="mb-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                      <div>
                        <p className="text-xs text-gray-500">
                          Price / Person
                        </p>
                        <p className="mt-1 font-bold text-[#D5A653]">
                          ৳{item.pricePerPerson.toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">
                          Guest Range
                        </p>
                        <p className="mt-1 font-semibold">
                          {item.minGuests}–{item.maxGuests}
                        </p>
                      </div>

                      <div className="col-span-2 flex items-center gap-2 text-sm text-gray-400">
                        <Utensils size={15} />
                        {item.menuItems?.length || 0} Menu Items
                      </div>
                    </div>

                    <Link
                      href={`/packages/${item._id}`}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#D5A653]/40 px-4 py-3 text-sm font-semibold text-[#D5A653] transition hover:bg-[#D5A653] hover:text-black"
                    >
                      View Package Details
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
