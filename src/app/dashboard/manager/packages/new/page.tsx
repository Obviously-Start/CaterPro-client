
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Trash2, Save } from "lucide-react";
import { createPackage, type MenuItem } from "@/lib/package-api";

interface Category {
  _id: string;
  name: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function NewPackagePage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    categoryId: "",
    pricePerPerson: "",
    minGuests: "1",
    maxGuests: "500",
    images: "",
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { name: "", category: "", description: "", image: "" },
  ]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(`${API_URL}/api/categories`);
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load categories.");
        }

        const categoryList = Array.isArray(result.data)
          ? result.data
          : result.data?.categories || [];

        setCategories(categoryList);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load categories."
        );
      } finally {
        setCategoryLoading(false);
      }
    }

    loadCategories();
  }, []);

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

    if (!form.categoryId) {
      setError("Please select a package category.");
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
      setError("Please complete each menu item correctly.");
      return;
    }

    const minGuests = Number(form.minGuests);
    const maxGuests = Number(form.maxGuests);
    const pricePerPerson = Number(form.pricePerPerson);

    if (
      !Number.isInteger(minGuests) ||
      !Number.isInteger(maxGuests) ||
      minGuests < 1 ||
      maxGuests < minGuests ||
      !Number.isFinite(pricePerPerson) ||
      pricePerPerson <= 0
    ) {
      setError("Please enter valid price and guest limits.");
      return;
    }

    setLoading(true);

    try {
      await createPackage({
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
        err instanceof Error ? err.message : "Failed to create package."
      );
    } finally {
      setLoading(false);
    }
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
          <h1 className="mt-3 text-3xl font-bold">Create New Package</h1>
          <p className="mt-2 text-sm text-white/50">
            Add a catering package with pricing, images and menu items.
          </p>
        </header>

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
                placeholder="e.g. Premium Wedding Catering"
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
                placeholder="Describe your catering package..."
                className="form-input resize-y"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/70">
                Package Category
              </label>
              <select
                required
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                disabled={categoryLoading}
                className="form-input"
              >
                <option value="">
                  {categoryLoading ? "Loading categories..." : "Select category"}
                </option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {!categoryLoading && categories.length === 0 && (
                <p className="mt-2 text-xs text-amber-400">
                  No categories available. Please check the Categories API.
                </p>
              )}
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
                placeholder="e.g. 500"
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
              Add 1–10 image URLs. Enter one URL per line or separate them with commas.
            </p>

            <textarea
              required
              rows={4}
              value={form.images}
              onChange={(e) =>
                setForm({ ...form, images: e.target.value })
              }
              placeholder={"https://example.com/image-1.jpg"}
              className="form-input resize-y"
            />
          </section>

          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Menu Items</h2>
                <p className="mt-1 text-sm text-white/45">
                  Add the food items included in this package.
                </p>
              </div>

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
                    disabled={menuItems.length === 1}
                    className="text-red-400 hover:text-red-300 disabled:opacity-30"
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
                    placeholder="Food category (e.g. Main Course)"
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
                  placeholder="Item description (optional)"
                  className="form-input resize-y"
                />

                <input
                  type="url"
                  value={item.image || ""}
                  onChange={(e) =>
                    updateMenuItem(index, "image", e.target.value)
                  }
                  placeholder="Food image URL (optional)"
                  className="form-input"
                />
              </div>
            ))}
          </section>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || categoryLoading || categories.length === 0}
            className="primary-button flex w-full items-center justify-center gap-2 py-4 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={18} />
            {loading ? "Creating Package..." : "Create Catering Package"}
          </button>
        </form>
      </div>
    </main>
  );
}
