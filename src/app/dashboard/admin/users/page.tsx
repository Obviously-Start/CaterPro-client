
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Search,
  Users,
  ShieldCheck,
  UserCheck,
  UserX,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: "Customer" | "Manager" | "Admin";
  isActive: boolean;
  emailVerified: boolean;
  createdAt?: string;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalUsers: number;
  limit: number;
}

export default function AdminUsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalUsers: 0,
    limit: 10,
  });

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [currentUserId, setCurrentUserId] = useState("");

  const loadUsers = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError("");

      const tokenResult = await authClient.token();

      if (tokenResult.error || !tokenResult.data?.token) {
        throw new Error("Authentication required. Please login again.");
      }

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });

      if (search.trim()) params.set("search", search.trim());
      if (role !== "all") params.set("role", role);
      if (status !== "all") params.set("status", status);

      const response = await fetch(
        `${API_URL}/api/users?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${tokenResult.data.token}`,
          },
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load users.");
      }

      setUsers(result.data || []);
      setPagination(
        result.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalUsers: 0,
          limit: 10,
        }
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [search, role, status]);

  useEffect(() => {
    let mounted = true;

    const checkAdmin = async () => {
      try {
        const session = await authClient.getSession();

        if (!mounted) return;

        const user = session.data?.user as
          | { id?: string; role?: string }
          | undefined;

        if (!user) {
          router.replace("/login");
          return;
        }

        if (user.role?.toLowerCase() !== "admin") {
          router.replace("/dashboard");
          return;
        }

        setCurrentUserId(user.id || "");
        await loadUsers(1);
      } catch {
        if (mounted) router.replace("/login");
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
    };
  }, [router, loadUsers]);

  const handleStatusChange = async (user: AdminUser) => {
    const nextStatus = !user.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus ? "activate" : "deactivate"
      } ${user.name}'s account?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(user.id);
      setError("");

      const tokenResult = await authClient.token();

      if (tokenResult.error || !tokenResult.data?.token) {
        throw new Error("Authentication required.");
      }

      const response = await fetch(
        `${API_URL}/api/users/${user.id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenResult.data.token}`,
          },
          body: JSON.stringify({ isActive: nextStatus }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update account.");
      }

      await loadUsers(pagination.currentPage);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update user."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    loadUsers(1);
  };

  const getRoleStyle = (userRole: string) => {
    switch (userRole) {
      case "Admin":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "Manager":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-[#D5A653]/10 text-[#D5A653] border-[#D5A653]/20";
    }
  };

  const activeUsers = users.filter((user) => user.isActive).length;
  const inactiveUsers = users.filter((user) => !user.isActive).length;
  const managers = users.filter((user) => user.role === "Manager").length;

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
              User Management
            </h1>
            <p className="mt-2 text-gray-400">
              Manage registered users and account access.
            </p>
          </div>

          <button
            onClick={() => loadUsers(pagination.currentPage)}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#171717] px-5 py-3 text-sm font-semibold transition hover:border-[#D5A653]/50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh Users
          </button>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Total Users",
              value: pagination.totalUsers,
              icon: Users,
            },
            {
              title: "Active Users",
              value: activeUsers,
              icon: UserCheck,
            },
            {
              title: "Inactive Users",
              value: inactiveUsers,
              icon: UserX,
            },
            {
              title: "Managers",
              value: managers,
              icon: ShieldCheck,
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

        {/* Filters */}
        <div className="mb-6 rounded-xl border border-white/10 bg-[#151515] p-5">
          <form
            onSubmit={handleSearch}
            className="grid gap-4 lg:grid-cols-[1fr_190px_190px_auto]"
          >
            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email..."
                className="w-full rounded-lg border border-white/10 bg-[#0B0B0B] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#D5A653]"
              />
            </div>

            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setTimeout(() => loadUsers(1), 0);
              }}
              className="rounded-lg border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#D5A653]"
            >
              <option value="all">All Roles</option>
              <option value="Customer">Customer</option>
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
            </select>

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setTimeout(() => loadUsers(1), 0);
              }}
              className="rounded-lg border border-white/10 bg-[#0B0B0B] px-4 py-3 text-sm outline-none focus:border-[#D5A653]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button
              type="submit"
              className="rounded-lg bg-[#D5A653] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#EBC47C]"
            >
              Search
            </button>
          </form>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* User Table */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-lg font-bold">Registered Users</h2>
            <p className="mt-1 text-sm text-gray-400">
              {pagination.totalUsers} users found
            </p>
          </div>

          {loading ? (
            <div className="p-16 text-center text-gray-400">
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="p-16 text-center">
              <Users size={35} className="mx-auto mb-4 text-gray-600" />
              <h3 className="font-semibold">No users found</h3>
              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="border-b border-white/10 bg-[#1B1B1B] text-gray-400">
                  <tr>
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Role</th>
                    <th className="px-6 py-4 font-medium">Verification</th>
                    <th className="px-6 py-4 font-medium">Joined</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 text-right font-medium">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-white/[0.02]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          {user.image ? (
                            <img
                              src={user.image}
                              alt={user.name}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D5A653]/10 font-bold text-[#D5A653]">
                              {user.name?.charAt(0).toUpperCase() || "U"}
                            </div>
                          )}

                          <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="mt-1 text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${getRoleStyle(user.role)}`}
                        >
                          {user.role}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={
                            user.emailVerified
                              ? "text-green-400"
                              : "text-yellow-400"
                          }
                        >
                          {user.emailVerified ? "Verified" : "Unverified"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-gray-400">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={
                            user.isActive
                              ? "text-green-400"
                              : "text-red-400"
                          }
                        >
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
                        {user.role === "Admin" ||
                        user.id === currentUserId ? (
                          <span className="text-xs text-gray-500">
                            Protected
                          </span>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(user)}
                            disabled={updatingId === user.id}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                              user.isActive
                                ? "border-red-500/20 text-red-400 hover:bg-red-500/10"
                                : "border-green-500/20 text-green-400 hover:bg-green-500/10"
                            }`}
                          >
                            {updatingId === user.id
                              ? "Updating..."
                              : user.isActive
                                ? "Deactivate"
                                : "Activate"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && users.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-5 sm:flex-row">
              <p className="text-sm text-gray-400">
                Page {pagination.currentPage} of {pagination.totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => loadUsers(pagination.currentPage - 1)}
                  disabled={pagination.currentPage <= 1}
                  className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-[#D5A653] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={() => loadUsers(pagination.currentPage + 1)}
                  disabled={
                    pagination.currentPage >= pagination.totalPages
                  }
                  className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-[#D5A653] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
