"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react";
import {
  updatePackage,
  type CateringPackage,
  type MenuItem,
} from "@/lib/package-api";

interface Category {
  _id: string;
  name: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function EditPackageClient() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const packageId = params.id;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    categoryId: "",
    pricePerPerson: "",
    minGuests: "",
    maxGuests: "",
    images: "",
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const [packageResponse, categoryResponse] = await Promise.all([
          fetch(`${API_URL}/api/packages/${packageId}`),
          fetch(`${API_URL}/api/categories`),
        ]);

        const packageResult = await packageResponse.json();
        const categoryResult = await categoryResponse.json();

        if (!packageResponse.ok || !packageResult.success) {
          throw new Error(
            packageResult.message || "Unable to load package."
          );
        }

        if (!categoryResponse.ok || !categoryResult.success) {
          throw new Error(
            categoryResult.message || "Unable to load categories."
          );
        }

        const item: CateringPackage = packageResult.data;

        const categoryList = Array.isArray(categoryResult.data)
          ? categoryResult.data
          : categoryResult.data?.categories || [];

        setCategories(categoryList);

        setForm({
          name: item.name || "",
          description: item.description || "",
          categoryId: String(item.categoryId || ""),
          pricePerPerson: String(item.pricePerPerson || ""),
          minGuests: String(item.minGuests || ""),
          maxGuests: String(item.maxGuests || ""),
          images: (item.images || []).join("\n"),
        });

        setMenuItems(
          item.menuItems?.length
            ? item.menuItems
            : [{ name: "", category: "", description: "", image: "" }]
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load package."
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [packageId]);

  function updateMenuItem(
    index: number,
    field: keyof MenuItem,
    value: string
  ) {
    setMenuItems((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  }

  function addMenuItem() {
    if (menuItems.length >= 100) return;

    setMenuItems((previous) => [
      ...previous,
      { name: "", category: "", description: "", image: "" },
    ]);
  }

  function removeMenuItem(index: number) {
    if (menuItems.length <= 1) return;

    setMenuItems((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const images = form.images
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter(Boolean);

    const cleanedMenuItems = menuItems.map((item) => ({
      name: item.name.trim(),
      category: item.category.trim(),
      ...(item.description?.trim()
        ? { description: item.description.trim() }
        : {}),
      ...(item.image?.trim() ? { image: item.image.trim() } : {}),
    }));

    const minGuests = Number(form.minGuests);
    const maxGuests = Number(form.maxGuests);
    const pricePerPerson = Number(form.pricePerPerson);

    if (!form.categoryId) {
      setError("Please select a category.");
      return;
    }

    if (
      images.length < 1 ||
      images.length > 10 ||
      images.some((url) => !/^https?:\/\/.+/i.test(url))
    ) {
      setError("Provide 1–10 valid image URLs.");
      return;
    }

    if (
      !Number.isInteger(minGuests) ||
      !Number.isInteger(maxGuests) ||
      minGuests < 1 ||
      maxGuests < minGuests ||
      !Number.isFinite(pricePerPerson) ||
      pricePerPerson <= 0
    ) {
      setError("Please enter valid pricing and guest limits.");
      return;
    }

    if (
      cleanedMenuItems.length < 1 ||
      cleanedMenuItems.length > 100 ||
      cleanedMenuItems.some(
        (item) =>
          item.name.length < 2 ||
          item.name.length > 100 ||
          item.category.length < 2 ||
          item.category.length > 50 ||
          (item.description && item.description.length > 300) ||
          (item.image && !/^https?:\/\/.+/i.test(item.image))
      )
    ) {
      setError("Please complete all menu items correctly.");
      return;
    }

    setSaving(true);

    try {
      await updatePackage(packageId, {
        name: form.name.trim(),
        description: form.description.trim(),
        categoryId: form.categoryId,
        pricePerPerson,
        minGuests,
        maxGuests,
        images,
        menuItems: cleanedMenuItems,
      });

      router.push("/dashboard/manager/packages");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update package."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0B0B0B] text-white">
        Loading package...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B0B0B] px-4 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/dashboard/manager/packages"
          className="mb-8 inline-flex items-center gap-2 text-sm text-white/55 hover:text-[#D5A653]"
        >
          <ArrowLeft size={17} />
          Back to Packages
        </Link>

        <header className="mb-9">
          <p className="text-sm font-semibold tracking-widest text-[#D5A653]">
            PACKAGE MANAGEMENT
          </p>
          <h1 className="mt-3 text-3xl font-bold">Edit Package</h1>
          <p className="mt-2 text-sm text-white/50">
            Update your catering package information.
          </p>
        </header>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Package Information</h2>

            <div>
              <label className="mb-2 block text-sm text-white/70">
                Package Name
              </label>
              <input
                required
                minLength={3}
                maxLength={100}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="form-input"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">
                Description
              </label>
              <textarea
                required
                minLength={20}
                maxLength={2000}
                rows={5}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="form-input resize-y"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">
                Category
              </label>
              <select
                required
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                className="form-input"
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </section>

          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Pricing & Guests</h2>

            <div>
              <label className="mb-2 block text-sm text-white/70">
                Price Per Person (BDT)
              </label>
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={form.pricePerPerson}
                onChange={(e) =>
                  setForm({ ...form, pricePerPerson: e.target.value })
                }
                className="form-input"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Minimum Guests
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.minGuests}
                  onChange={(e) =>
                    setForm({ ...form, minGuests: e.target.value })
                  }
                  className="form-input"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Maximum Guests
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  value={form.maxGuests}
                  onChange={(e) =>
                    setForm({ ...form, maxGuests: e.target.value })
                  }
                  className="form-input"
                />
              </div>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <h2 className="text-xl font-semibold">Package Images</h2>
            <p className="text-sm text-white/45">
              Enter 1–10 image URLs, one per line.
            </p>
            <textarea
              required
              rows={4}
              value={form.images}
              onChange={(e) =>
                setForm({ ...form, images: e.target.value })
              }
              className="form-input resize-y"
            />
          </section>

          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">Menu Items</h2>

              <button
                type="button"
                onClick={addMenuItem}
                disabled={menuItems.length >= 100}
                className="flex items-center gap-2 rounded-lg border border-[#D5A653]/40 px-4 py-2 text-sm text-[#D5A653] hover:bg-[#D5A653]/10 disabled:opacity-40"
              >
                <Plus size={16} />
                Add Item
              </button>
            </div>

            {menuItems.map((item, index) => (
              <div
                key={index}
                className="space-y-4 rounded-xl border border-white/10 bg-[#0B0B0B] p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#D5A653]">
                    Menu Item {index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeMenuItem(index)}
                    disabled={menuItems.length <= 1}
                    className="text-red-400 disabled:opacity-30"
                    aria-label="Remove menu item"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={item.name}
                    onChange={(e) =>
                      updateMenuItem(index, "name", e.target.value)
                    }
                    placeholder="Food item name"
                    className="form-input"
                  />

                  <input
                    required
                    minLength={2}
                    maxLength={50}
                    value={item.category}
                    onChange={(e) =>
                      updateMenuItem(index, "category", e.target.value)
                    }
                    placeholder="Food category"
                    className="form-input"
                  />
                </div>

                <textarea
                  rows={2}
                  maxLength={300}
                  value={item.description || ""}
                  onChange={(e) =>
                    updateMenuItem(index, "description", e.target.value)
                  }
                  placeholder="Description (optional)"
                  className="form-input resize-y"
                />

                <input
                  type="url"
                  value={item.image || ""}
                  onChange={(e) =>
                    updateMenuItem(index, "image", e.target.value)
                  }
                  placeholder="Image URL (optional)"
                  className="form-input"
                />
              </div>
            ))}
          </section>

          <button
            type="submit"
            disabled={saving}
            className="primary-button flex w-full items-center justify-center gap-2 py-4 disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? "Updating Package..." : "Update Package"}
          </button>
        </form>
      </div>
    </main>
  );
}