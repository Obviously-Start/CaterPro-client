
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Package,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";

import {
  getManagerPackages,
  deactivatePackage,
  type CateringPackage,
} from "@/lib/package-api";

export default function ManagerPackagesPage() {
  const router = useRouter();

  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState("");

  const loadPackages = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await getManagerPackages();
      setPackages(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load packages."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPackages();
  }, [loadPackages]);

  const handleDeactivate = async (id: string, name: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate "${name}"?`
    );

    if (!confirmed) return;

    setActionId(id);
    setError("");

    try {
      await deactivatePackage(id);
      setPackages((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, isActive: false } : item
        )
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to deactivate package."
      );
    } finally {
      setActionId("");
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard/manager"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-[#D5A653]"
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>

        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold tracking-widest text-[#D5A653]">
              PACKAGE MANAGEMENT
            </p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              My Packages
            </h1>
            <p className="mt-2 text-sm text-white/50">
              Manage your catering packages and services.
            </p>
          </div>

          <Link
            href="/dashboard/manager/packages/new"
            className="primary-button flex items-center gap-2 px-5 py-3 text-sm"
          >
            <Plus size={18} />
            Add Package
          </Link>
        </header>

        <div className="mt-10 flex items-center justify-between">
          <p className="text-sm text-white/50">
            Total packages:{" "}
            <span className="font-semibold text-white">
              {packages.length}
            </span>
          </p>

          <button
            onClick={loadPackages}
            disabled={loading}
            className="flex items-center gap-2 text-sm text-[#D5A653] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="py-20 text-center text-white/50">
            Loading packages...
          </div>
        ) : packages.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#151515] px-6 py-20 text-center">
            <Package size={42} className="mx-auto text-[#D5A653]" />
            <h2 className="mt-5 text-xl font-semibold">
              No Packages Found
            </h2>
            <p className="mt-2 text-sm text-white/45">
              You haven't created any catering packages yet.
            </p>
            <Link
              href="/dashboard/manager/packages/new"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D5A653]"
            >
              <Plus size={17} />
              Create Your First Package
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]"
              >
                <div className="relative h-48 bg-[#202020]">
                  {item.images?.[0] ? (
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Package size={42} className="text-white/20" />
                    </div>
                  )}

                  <span
                    className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                      item.isActive
                        ? "bg-green-500/15 text-green-400"
                        : "bg-red-500/15 text-red-400"
                    }`}
                  >
                    {item.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="p-5">
                  <h2 className="text-lg font-semibold">{item.name}</h2>

                  <p className="mt-2 line-clamp-2 text-sm text-white/50">
                    {item.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/45">Price per person</span>
                      <span className="font-semibold text-[#D5A653]">
                        ৳{item.pricePerPerson.toLocaleString("en-BD")}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-white/45">Minimum guests</span>
                      <span>{item.minGuests}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-white/45">Menu items</span>
                      <span>{item.menuItems?.length || 0}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Link
                      href={`/dashboard/manager/packages/${item._id}/edit`}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 py-2.5 text-sm transition hover:border-[#D5A653] hover:text-[#D5A653]"
                    >
                      <Pencil size={15} />
                      Edit
                    </Link>

                    {item.isActive && (
                      <button
                        onClick={() =>
                          handleDeactivate(item._id, item.name)
                        }
                        disabled={actionId === item._id}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-500/20 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                        {actionId === item._id ? "Working..." : "Deactivate"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
