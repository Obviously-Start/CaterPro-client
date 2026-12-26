
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  Sparkles,
  Loader2,
} from "lucide-react";
import {
  createPackage,
  getManagerPackages,
  updatePackage,
  type MenuItem,
} from "@/lib/package-api";

interface Category {
  _id: string;
  name: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const demoPackages = [
  {
    name: "Royal Wedding Feast",
    description:
      "An elegant Bengali wedding feast featuring aromatic biryani, traditional curries, premium kebabs and delightful desserts.",
    keyword: "wedding",
    price: 1200,
    min: 50,
    max: 1000,
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=85",
    foods: ["Chicken Roast", "Kacchi Biryani", "Beef Rezala", "Jali Kebab", "Shahi Firni"],
  },
  {
    name: "Premium Kacchi Feast",
    description:
      "A premium traditional Kacchi experience prepared with fragrant rice, tender mutton and authentic Bengali flavours.",
    keyword: "wedding",
    price: 950,
    min: 30,
    max: 500,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=1200&q=85",
    foods: ["Mutton Kacchi", "Borhani", "Jali Kebab", "Chicken Roast", "Jorda"],
  },
  {
    name: "Grand Reception Dinner",
    description:
      "A luxurious reception dinner with a carefully selected combination of traditional favourites and premium dishes.",
    keyword: "wedding",
    price: 1500,
    min: 100,
    max: 1500,
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=85",
    foods: ["Morog Polao", "Beef Rezala", "Grilled Chicken", "Salad", "Shahi Dessert"],
  },
  {
    name: "Corporate Executive Lunch",
    description:
      "A professional lunch arrangement designed for corporate meetings, conferences and business events.",
    keyword: "corporate",
    price: 650,
    min: 20,
    max: 500,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=85",
    foods: ["Chicken Fried Rice", "Grilled Chicken", "Mixed Vegetables", "Fresh Salad", "Brownie"],
  },
  {
    name: "Birthday Celebration",
    description:
      "Make birthdays memorable with delicious party favourites, snacks, refreshing drinks and desserts.",
    keyword: "birthday",
    price: 550,
    min: 15,
    max: 200,
    image:
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=1200&q=85",
    foods: ["Chicken Fry", "Fried Rice", "Pasta", "Birthday Cake", "Soft Drinks"],
  },
  {
    name: "Outdoor BBQ Party",
    description:
      "A delicious outdoor barbecue experience with freshly grilled meats, naan bread and classic side dishes.",
    keyword: "outdoor",
    price: 850,
    min: 20,
    max: 300,
    image:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1200&q=85",
    foods: ["BBQ Chicken", "Beef Seekh Kebab", "Garlic Naan", "Grilled Vegetables", "Mint Salad"],
  },
  {
    name: "Traditional Bengali Feast",
    description:
      "Celebrate Bengali food culture with traditional rice, fish, meat curry and authentic local desserts.",
    keyword: "family",
    price: 750,
    min: 20,
    max: 400,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1200&q=85",
    foods: ["Steamed Rice", "Rui Fish Curry", "Beef Bhuna", "Dal", "Mishti Doi"],
  },
  {
    name: "Seafood Special",
    description:
      "A special seafood menu featuring delicious fish, prawns and carefully prepared coastal-inspired dishes.",
    keyword: "seafood",
    price: 1100,
    min: 20,
    max: 300,
    image:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=1200&q=85",
    foods: ["Grilled Fish", "Prawn Malai Curry", "Fish Fry", "Jeera Rice", "Lemon Dessert"],
  },
  {
    name: "Family Get-Together",
    description:
      "A warm and delicious family dining package suitable for reunions, home celebrations and special gatherings.",
    keyword: "family",
    price: 500,
    min: 10,
    max: 150,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=85",
    foods: ["Chicken Polao", "Chicken Roast", "Vegetable Curry", "Salad", "Firni"],
  },
  {
    name: "Kids Party Combo",
    description:
      "A fun and colourful menu with kid-friendly favourites, tasty snacks, refreshing drinks and sweet treats.",
    keyword: "birthday",
    price: 450,
    min: 10,
    max: 150,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=85",
    foods: ["Mini Pizza", "Chicken Nuggets", "French Fries", "Pasta", "Chocolate Cupcake"],
  },
  {
    name: "Iftar & Ramadan Feast",
    description:
      "A generous Ramadan iftar arrangement featuring traditional snacks, refreshing drinks and satisfying main dishes.",
    keyword: "iftar",
    price: 600,
    min: 20,
    max: 500,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=85",
    foods: ["Chicken Haleem", "Beguni", "Piyaju", "Dates & Fruits", "Jilapi"],
  },
  {
    name: "Anniversary Dinner",
    description:
      "An elegant dinner experience for anniversaries and romantic celebrations with a premium multi-course menu.",
    keyword: "family",
    price: 900,
    min: 10,
    max: 100,
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85",
    foods: ["Creamy Pasta", "Grilled Chicken", "Garlic Bread", "Garden Salad", "Chocolate Mousse"],
  },
  {
    name: "Office Party Buffet",
    description:
      "A crowd-pleasing buffet package for office parties, team celebrations and company events.",
    keyword: "corporate",
    price: 700,
    min: 25,
    max: 500,
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=85",
    foods: ["Beef Tehari", "Chicken Roast", "Mixed Vegetables", "Salad", "Soft Drinks"],
  },
  {
    name: "Premium Buffet Deluxe",
    description:
      "An extensive buffet experience with a balanced selection of premium starters, main courses and desserts.",
    keyword: "corporate",
    price: 1350,
    min: 50,
    max: 1000,
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=85",
    foods: ["Mutton Biryani", "Grilled Prawns", "Chicken Steak", "Pasta", "Cheesecake"],
  },
  {
    name: "Royal Grand Celebration",
    description:
      "Our signature celebration package combining premium Bengali dishes, international favourites and delightful desserts.",
    keyword: "wedding",
    price: 1800,
    min: 100,
    max: 2000,
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85",
    foods: ["Royal Kacchi", "Mutton Rezala", "Grilled Prawns", "Chicken Roast", "Premium Dessert Platter"],
  },
];

const foodImages = {
  biryani:
    "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&q=85",
  rice:
    "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=900&q=85",
  chicken:
    "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=900&q=85",
  roast:
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85",
  beef:
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85",
  kebab:
    "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=900&q=85",
  fish:
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900&q=85",
  seafood:
    "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=900&q=85",
  vegetable:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
  salad:
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85",
  pasta:
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=85",
  pizza:
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=85",
  fries:
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85",
  dessert:
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=85",
  cake:
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85",
  drink:
    "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900&q=85",
  dates:
    "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=900&q=85",
  bread:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=85",
  default:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=85",
};

function getFoodImage(name: string) {
  const lower = name.toLowerCase();

  if (lower.includes("biryani") || lower.includes("kacchi")) return foodImages.biryani;
  if (lower.includes("rice") || lower.includes("polao") || lower.includes("tehari")) return foodImages.rice;
  if (lower.includes("pizza")) return foodImages.pizza;
  if (lower.includes("fries")) return foodImages.fries;
  if (lower.includes("chicken")) return foodImages.chicken;
  if (lower.includes("roast") || lower.includes("rezala") || lower.includes("bhuna")) return foodImages.roast;
  if (lower.includes("beef") || lower.includes("mutton")) return foodImages.beef;
  if (lower.includes("kebab")) return foodImages.kebab;
  if (lower.includes("fish") || lower.includes("rui")) return foodImages.fish;
  if (lower.includes("prawn") || lower.includes("seafood")) return foodImages.seafood;
  if (lower.includes("vegetable") || lower.includes("dal")) return foodImages.vegetable;
  if (lower.includes("salad")) return foodImages.salad;
  if (lower.includes("pasta") || lower.includes("noodle")) return foodImages.pasta;
  if (lower.includes("naan") || lower.includes("bread")) return foodImages.bread;
  if (lower.includes("cake") || lower.includes("cupcake") || lower.includes("cheesecake")) return foodImages.cake;
  if (
    lower.includes("dessert") ||
    lower.includes("firni") ||
    lower.includes("doi") ||
    lower.includes("jorda") ||
    lower.includes("mousse") ||
    lower.includes("jilapi") ||
    lower.includes("brownie")
  ) {
    return foodImages.dessert;
  }
  if (lower.includes("drink") || lower.includes("borhani") || lower.includes("lemon")) return foodImages.drink;
  if (lower.includes("dates") || lower.includes("fruits")) return foodImages.dates;

  return foodImages.default;
}

function getFoodCategory(name: string) {
  const lower = name.toLowerCase();

  if (
    lower.includes("cake") ||
    lower.includes("dessert") ||
    lower.includes("firni") ||
    lower.includes("doi") ||
    lower.includes("jorda") ||
    lower.includes("mousse") ||
    lower.includes("cheesecake") ||
    lower.includes("cupcake") ||
    lower.includes("jilapi") ||
    lower.includes("brownie")
  ) {
    return "Dessert";
  }

  if (
    lower.includes("drink") ||
    lower.includes("borhani") ||
    lower.includes("lemon") ||
    lower.includes("dates")
  ) {
    return "Beverage";
  }

  if (
    lower.includes("salad") ||
    lower.includes("vegetable") ||
    lower.includes("dal") ||
    lower.includes("naan") ||
    lower.includes("bread")
  ) {
    return "Side Dish";
  }

  if (
    lower.includes("kebab") ||
    lower.includes("fry") ||
    lower.includes("nugget") ||
    lower.includes("beguni") ||
    lower.includes("piyaju") ||
    lower.includes("fries")
  ) {
    return "Starter";
  }

  return "Main Course";
}

function buildDemoMenu(foods: string[]): MenuItem[] {
  return foods.map((food) => ({
    name: food,
    category: getFoodCategory(food),
    description: `${food}, freshly prepared by our catering kitchen using quality ingredients.`,
    image: getFoodImage(food),
  }));
}

export default function NewPackagePage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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

        const list = Array.isArray(result.data)
          ? result.data
          : result.data?.categories || [];

        setCategories(list);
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

  function findCategory(keyword: string) {
    const normalizedKeyword = keyword.toLowerCase();

    const matched = categories.find((category) =>
      category.name.toLowerCase().includes(normalizedKeyword)
    );

    return matched?._id || categories[0]?._id || "";
  }

  async function createAllDemoPackages() {
    setError("");
    setNotice("");

    if (!categories.length) {
      setError(
        "No categories found. Create categories from Admin Dashboard first."
      );
      return;
    }

    const confirmed = window.confirm(
      "This will update existing demo packages with food images and create only missing demo packages. Continue?"
    );

    if (!confirmed) return;

    setBulkLoading(true);
    setBulkProgress(0);

    let created = 0;
    let updated = 0;
    let processed = 0;

    try {
      // Load the logged-in manager's existing active packages.
      const existingResponse = await getManagerPackages();
      const existingPackages = existingResponse.data || [];

      for (const item of demoPackages) {
        const categoryId = findCategory(item.keyword);

        if (!categoryId) {
          throw new Error("Could not find a category for " + item.name);
        }

        const menu = buildDemoMenu(item.foods);

        const existingPackage = existingPackages.find(
          (pkg) =>
            pkg.name.trim().toLowerCase() === item.name.toLowerCase()
        );

        if (existingPackage) {
          // Update the existing package instead of creating a duplicate.
          await updatePackage(existingPackage._id, {
            menuItems: menu,
          });

          updated++;
        } else {
          // Create only packages that do not already exist.
          await createPackage({
            name: item.name,
            description: item.description,
            categoryId,
            pricePerPerson: item.price,
            minGuests: item.min,
            maxGuests: item.max,
            images: [item.image],
            menuItems: menu,
          });

          created++;
        }

        processed++;
        setBulkProgress(processed);
      }

      setNotice(
        `Completed! ${created} packages created and ${updated} existing packages updated with food images.`
      );

      router.push("/dashboard/manager/packages");
      router.refresh();
    } catch (err) {
      setError(
        `${processed} of 15 packages processed. ${created} created, ${updated} updated. ${
          err instanceof Error ? err.message : "Please check your API."
        }`
      );
    } finally {
      setBulkLoading(false);
    }
  }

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

    setMenuItems((previous) => previous.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");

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
      images.some((url) => {
        try {
          const parsed = new URL(url);
          return !["http:", "https:"].includes(parsed.protocol);
        } catch {
          return true;
        }
      })
    ) {
      setError("Provide 1–10 valid package image URLs.");
      return;
    }

    if (
      cleanedMenuItems.some((item) => {
        let invalidImage = false;

        if (item.image) {
          try {
            const parsed = new URL(item.image);
            invalidImage = !["http:", "https:"].includes(parsed.protocol);
          } catch {
            invalidImage = true;
          }
        }

        return (
          item.name.length < 2 ||
          item.name.length > 100 ||
          item.category.length < 2 ||
          item.category.length > 50 ||
          (item.description && item.description.length > 300) ||
          invalidImage
        );
      })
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
            Create individual packages or populate your demo catalogue.
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-[#D5A653]/30 bg-gradient-to-br from-[#20190F] to-[#151515] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-[#D5A653]/15 p-3 text-[#D5A653]">
              <Sparkles size={25} />
            </div>

            <div className="flex-1">
              <h2 className="text-xl font-bold">15 Premium Demo Packages</h2>

              <p className="mt-2 text-sm leading-6 text-white/60">
                Create or repair 15 catering packages with package cover
                images, food images for all 75 menu items, BDT pricing and
                guest limits.
              </p>

              <p className="mt-2 text-xs text-white/40">
                Existing packages belonging to this Manager will be updated
                instead of duplicated.
              </p>

              <button
                type="button"
                onClick={createAllDemoPackages}
                disabled={
                  bulkLoading || categoryLoading || categories.length === 0
                }
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D5A653] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#EBC47C] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {bulkLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={17} />
                    Processing {bulkProgress}/15...
                  </>
                ) : (
                  <>
                    <Sparkles size={17} />
                    Create / Repair 15 Demo Packages
                  </>
                )}
              </button>

              {bulkLoading && (
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#D5A653] transition-all"
                    style={{ width: `${(bulkProgress / 15) * 100}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        </section>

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
              placeholder="https://example.com/package-image.jpg"
              className="form-input resize-y"
            />
          </section>

          <section className="space-y-5 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Menu Items</h2>
                <p className="mt-1 text-sm text-white/45">
                  Add food names, categories, descriptions and individual food image URLs.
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

          {notice && (
            <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
              {notice}
            </div>
          )}

          <button
            type="submit"
            disabled={
              loading || categoryLoading || categories.length === 0
            }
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
