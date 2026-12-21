
"use client";

import { useEffect, useMemo, useState } from "react";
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

export default function PackagesPage() {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    const fetchData = async () => {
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
            packageResult.message || "Failed to load catering packages."
          );
        }

        setPackages(
          Array.isArray(packageResult.data) ? packageResult.data : []
        );

        if (!categoryResponse.ok || !categoryResult.success) {
          setCategories([]);
        } else {
          const categoryData = Array.isArray(categoryResult.data)
            ? categoryResult.data
            : categoryResult.data?.categories || [];

          setCategories(categoryData);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading packages."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getCategoryName = (categoryId: string) => {
    const found = categories.find(
      (item) => item._id === String(categoryId)
    );

    return found?.name || "Catering";
  };

  const filteredPackages = useMemo(() => {
    let result = [...packages];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(keyword) ||
          item.description.toLowerCase().includes(keyword) ||
          getCategoryName(item.categoryId).toLowerCase().includes(keyword)
      );
    }

    if (category !== "All") {
      result = result.filter(
        (item) => String(item.categoryId) === category
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (item) => item.pricePerPerson <= Number(maxPrice)
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    }

    return result;
  }, [packages, search, category, maxPrice, sort, categories]);

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#d5a653]/10 blur-[110px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
            Discover Our Collection
          </p>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Catering Packages for
            <span className="text-[#d5a653]"> Every Occasion.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            Explore our catering packages, compare menus and pricing,
            and find the perfect food experience for your next event.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        {/* Search and Filters */}
        <div className="mb-9 rounded-2xl border border-white/10 bg-[#141414] p-4 sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search catering packages..."
                className="form-input pl-11"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input"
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
              onChange={(e) => setSort(e.target.value)}
              className="form-input"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>

            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max price per person"
              className="form-input"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
            <p className="flex items-center gap-2 text-sm text-zinc-400">
              <SlidersHorizontal size={15} />
              {filteredPackages.length} packages found
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSort("newest");
                setMaxPrice("");
              }}
              className="text-xs font-medium text-[#d5a653] transition hover:text-[#edc77e]"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-72 items-center justify-center gap-3 text-zinc-400">
            <Loader2
              size={24}
              className="animate-spin text-[#d5a653]"
            />
            Loading catering packages...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 px-6 py-16 text-center">
            <AlertCircle
              size={40}
              className="mx-auto mb-4 text-red-400"
            />

            <h2 className="text-xl font-semibold">
              Unable to Load Packages
            </h2>

            <p className="mt-2 text-sm text-zinc-400">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-semibold text-black hover:bg-[#e8bd72]"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredPackages.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#141414] px-6 py-20 text-center">
            <PackageOpen
              size={45}
              className="mx-auto mb-4 text-zinc-600"
            />

            <h2 className="text-xl font-semibold">
              No Packages Found
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or filters.
            </p>
          </div>
        )}

        {/* Package Cards */}
        {!loading && !error && filteredPackages.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredPackages.map((item) => (
              <article
                key={item._id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition duration-300 hover:-translate-y-1 hover:border-[#d5a653]/40"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#202020]">
                  {item.images?.[0] ? (
                    <img
                      src={item.images[0]}
                      alt={item.name}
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

                {/* Content */}
                <div className="p-5">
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
                        ৳{item.pricePerPerson.toLocaleString("en-BD")}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-zinc-500">
                        Minimum Guests
                      </p>

                      <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                        <Users size={16} className="text-[#d5a653]" />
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

                  <Link
                    href={`/packages/${item._id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d5a653] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#e8bd72]"
                  >
                    View Package Details
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
