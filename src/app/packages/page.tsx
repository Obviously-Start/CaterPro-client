
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  Users,
  ArrowRight,
  Loader2,
  PackageOpen,
  AlertCircle,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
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
    category: string;
    description?: string;
    image?: string;
  }[];
  createdAt?: string;
  averageRating?: number;
  totalReviews?: number;
}

interface Category {
  _id: string;
  name: string;
}

interface PackageResponse {
  success: boolean;
  message?: string;
  total: number;
  data: CateringPackage[];
  pagination: {
    currentPage: number;
    totalPages: number;
    limit: number;
  };
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchPackages = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
        limit: "9",
        sort,
      });

      if (search.trim()) {
        params.set("search", search.trim());
      }

      if (category !== "All") {
        params.set("category", category);
      }

      if (minPrice !== "") {
        params.set("minPrice", minPrice);
      }

      if (maxPrice !== "") {
        params.set("maxPrice", maxPrice);
      }

      const response = await fetch(
        `${API_URL}/api/packages?${params.toString()}`,
        { cache: "no-store" }
      );

      const result: PackageResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load catering packages."
        );
      }

      setPackages(Array.isArray(result.data) ? result.data : []);
      setTotal(result.total || 0);
      setTotalPages(result.pagination?.totalPages || 0);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load catering packages."
      );
      setPackages([]);
    } finally {
      setLoading(false);
    }
  }, [page, search, category, sort, minPrice, maxPrice]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/categories`,
          { cache: "no-store" }
        );

        const result = await response.json();

        if (response.ok && result.success) {
          const data = Array.isArray(result.data)
            ? result.data
            : result.data?.categories || [];

          setCategories(data);
        }
      } catch {
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  const getCategoryName = (categoryId: string) => {
    return (
      categories.find(
        (item) => item._id === String(categoryId)
      )?.name || "Catering"
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("newest");
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
  };

  const changeFilter = (
    setter: (value: string) => void,
    value: string
  ) => {
    setter(value);
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#d5a653]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
            Discover Our Collection
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Catering Packages for
            <span className="text-[#d5a653]">
              {" "}Every Occasion.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Explore catering packages, compare menus and pricing,
            and discover the perfect food experience for your event.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="mb-9 rounded-2xl border border-white/10 bg-[#141414] p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                size={19}
                className="text-[#d5a653]"
              />
              <h2 className="font-semibold">
                Find Your Perfect Package
              </h2>
            </div>

            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs font-medium text-[#d5a653] transition hover:text-[#edc77e]"
            >
              <X size={14} />
              Clear Filters
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                value={search}
                onChange={(e) =>
                  changeFilter(setSearch, e.target.value)
                }
                placeholder="Search package name..."
                aria-label="Search packages"
                className="form-input pl-11"
              />
            </div>

            <select
              value={category}
              onChange={(e) =>
                changeFilter(setCategory, e.target.value)
              }
              className="form-input"
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) =>
                changeFilter(setSort, e.target.value)
              }
              className="form-input"
              aria-label="Sort packages"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) =>
                changeFilter(setMinPrice, e.target.value)
              }
              placeholder="Minimum price per person"
              aria-label="Minimum price"
              className="form-input"
            />

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) =>
                changeFilter(setMaxPrice, e.target.value)
              }
              placeholder="Maximum price per person"
              aria-label="Maximum price"
              className="form-input"
            />
          </div>

          <div className="mt-5 border-t border-white/5 pt-4">
            <p className="text-sm text-zinc-400">
              <span className="font-semibold text-white">
                {total}
              </span>{" "}
              catering packages available
            </p>
          </div>
        </div>

        {loading && (
          <div className="flex min-h-72 items-center justify-center gap-3 text-zinc-400">
            <Loader2
              size={24}
              className="animate-spin text-[#d5a653]"
            />
            Loading catering packages...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-16 text-center">
            <AlertCircle
              size={40}
              className="mx-auto mb-4 text-red-400"
            />

            <h2 className="text-xl font-semibold">
              Unable to Load Packages
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              {error}
            </p>

            <button
              onClick={fetchPackages}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-semibold text-black hover:bg-[#e8bd72]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && packages.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#141414] px-6 py-20 text-center">
            <PackageOpen
              size={45}
              className="mx-auto mb-4 text-zinc-600"
            />

            <h2 className="text-xl font-semibold">
              No Packages Found
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or price filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-5 text-sm font-semibold text-[#d5a653]"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {!loading && !error && packages.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {packages.map((item) => (
                <article
                  key={item._id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition duration-300 hover:-translate-y-1 hover:border-[#d5a653]/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#202020]">
                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-zinc-600">
                        <PackageOpen size={45} />
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-medium text-[#e6bd72] backdrop-blur">
                      {getCategoryName(item.categoryId)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-xl font-semibold transition group-hover:text-[#d5a653]">
                      {item.name}
                    </h2>

                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-400">
                      {item.description}
                    </p>

                    <div className="my-5 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                      <div>
                        <p className="text-xs text-zinc-500">
                          Price Per Person
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#d5a653]">
                          ৳{Number(item.pricePerPerson).toLocaleString("en-BD")}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-zinc-500">
                          Minimum Guests
                        </p>

                        <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                          <Users
                            size={16}
                            className="text-[#d5a653]"
                          />
                          {item.minGuests} Guests
                        </p>
                      </div>
                    </div>

                    <div className="mb-5 flex items-center justify-between text-xs text-zinc-500">
                      <span>
                        {item.menuItems?.length || 0} Menu Items
                      </span>

                      <span>
                        Up to {item.maxGuests} Guests
                      </span>
                    </div>

                    <div className="mt-auto">
                      <Link
                        href={`/packages/${item._id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e8bd72]"
                      >
                        View Package Details
                        <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-[#d5a653] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <span className="text-sm text-zinc-400">
                  Page <span className="font-semibold text-white">{page}</span>
                  {" "}of{" "}
                  <span className="font-semibold text-white">{totalPages}</span>
                </span>

                <button
                  onClick={() =>
                    setPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={page >= totalPages}
                  className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-3 text-sm transition hover:border-[#d5a653] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
