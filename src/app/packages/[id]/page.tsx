"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Users,
  UtensilsCrossed,
  PackageOpen,
  Loader2,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface MenuItem {
  name: string;
  description?: string;
  category: string;
  image?: string;
}

interface CateringPackage {
  _id: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: number;
  minGuests: number;
  maxGuests: number;
  images: string[];
  menuItems: MenuItem[];
  averageRating?: number;
  totalReviews?: number;
}

interface Category {
  _id: string;
  name: string;
}

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=900&q=85`;

const fallbackImages: [RegExp, string][] = [
  [/biryani|kacchi|tehari|polao|rice/, unsplash("1563379091339-03246963d96a")],
  [/chicken|roast|rezala/, unsplash("1603894584373-5ac82b2ae398")],
  [/beef|mutton|bhuna|kebab/, unsplash("1544025162-d76694265947")],
  [/fish|rui|prawn|seafood/, unsplash("1519708227418-c8fd9a32b7a2")],
  [/salad|vegetable|dal/, unsplash("1512621776951-a57141f2eefd")],
  [/naan|bread/, unsplash("1509440159596-0249088772ff")],
  [/drink|borhani|lemonade|juice/, unsplash("1544145945-f90425340c7e")],
  [/cake|dessert|firni|doi|jorda|mousse|jilapi|brownie/, unsplash("1578985545062-69928b1d9587")],
  [/pizza/, unsplash("1513104890138-7c749659a591")],
];

const defaultFoodImage = unsplash("1555244162-803834f70033");

function getFallbackImage(name: string) {
  const lower = name.toLowerCase();
  const match = fallbackImages.find(([pattern]) => pattern.test(lower));
  return match ? match[1] : defaultFoodImage;
}

function MenuItemImage({ item }: { item: MenuItem }) {
  const sources = [item.image, getFallbackImage(item.name)].filter(
    (source): source is string => Boolean(source)
  );
  const [sourceIndex, setSourceIndex] = useState(0);
  const src = sources[sourceIndex];

  if (!src) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center bg-[#202020] text-zinc-600">
        <UtensilsCrossed size={40} />
      </div>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt={item.name}
      referrerPolicy="no-referrer"
      onError={() => setSourceIndex((current) => current + 1)}
      className="aspect-[16/9] w-full object-cover"
    />
  );
}

export default function PackageDetailsPage() {
  const params = useParams<{ id: string }>();
  const packageId = params.id;

  const [packageData, setPackageData] =
    useState<CateringPackage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!packageId) return;

    const fetchPackage = async () => {
      try {
        setLoading(true);
        setError("");

        const [packageResponse, categoryResponse] =
          await Promise.all([
            fetch(`${API_URL}/api/packages/${packageId}`, {
              cache: "no-store",
            }),
            fetch(`${API_URL}/api/categories`, {
              cache: "no-store",
            }),
          ]);

        const packageResult = await packageResponse.json();
        const categoryResult = await categoryResponse.json();

        if (!packageResponse.ok || !packageResult.success) {
          throw new Error(
            packageResult.message || "Package not found."
          );
        }

        const data = packageResult.data;

        setPackageData(data);
        setSelectedImage(data.images?.[0] || "");

        if (categoryResponse.ok && categoryResult.success) {
          const categoryData = Array.isArray(categoryResult.data)
            ? categoryResult.data
            : categoryResult.data?.categories || [];

          setCategories(categoryData);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load package details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [packageId]);

  const categoryName =
    categories.find(
      (item) =>
        item._id === String(packageData?.categoryId)
    )?.name || "Catering";

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] text-zinc-400">
        <Loader2
          size={30}
          className="mr-3 animate-spin text-[#d5a653]"
        />
        Loading package details...
      </main>
    );
  }

  if (error || !packageData) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0b0b0b] px-5 text-center text-white">
        <AlertCircle size={48} className="mb-5 text-red-400" />
        <h1 className="text-2xl font-bold">
          Unable to Load Package
        </h1>
        <p className="mt-3 text-sm text-zinc-400">
          {error || "The requested package could not be found."}
        </p>
        <Link
          href="/packages"
          className="mt-7 rounded-lg bg-[#d5a653] px-6 py-3 font-semibold text-black transition hover:bg-[#e8bd72]"
        >
          Back to Packages
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      {/* Header */}
      <section className="border-b border-white/10 bg-[#11100d] px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-[#d5a653]"
          >
            <ArrowLeft size={17} />
            Back to Catering Packages
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Image Gallery */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={packageData.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center text-zinc-600">
                  <PackageOpen size={65} />
                </div>
              )}
            </div>

            {packageData.images?.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {packageData.images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setSelectedImage(image)}
                    className={`overflow-hidden rounded-xl border-2 transition ${
                      selectedImage === image
                        ? "border-[#d5a653]"
                        : "border-white/10 hover:border-white/40"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${packageData.name} ${index + 1}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Package Information */}
          <div>
            <span className="inline-flex rounded-full border border-[#d5a653]/30 bg-[#d5a653]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#e6bd72]">
              {categoryName}
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {packageData.name}
            </h1>

            <p className="mt-5 text-sm leading-8 text-zinc-400 sm:text-base">
              {packageData.description}
            </p>

            {/* Price */}
            <div className="mt-8 rounded-2xl border border-[#d5a653]/20 bg-[#15130f] p-6">
              <p className="text-sm text-zinc-400">
                Price Per Person
              </p>
              <p className="mt-2 text-4xl font-bold text-[#d5a653]">
                ৳{packageData.pricePerPerson.toLocaleString("en-BD")}
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                Final booking amount depends on the number of guests.
              </p>
            </div>

            {/* Guest Information */}
            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
                <Users size={22} className="text-[#d5a653]" />
                <p className="mt-3 text-xs text-zinc-500">
                  Minimum Guests
                </p>
                <p className="mt-1 text-xl font-semibold">
                  {packageData.minGuests}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
                <Users size={22} className="text-[#d5a653]" />
                <p className="mt-3 text-xs text-zinc-500">
                  Maximum Guests
                </p>
                <p className="mt-1 text-xl font-semibold">
                  {packageData.maxGuests}
                </p>
              </div>
            </div>

            {/* Booking CTA */}
            <Link
              href={`/dashboard/customer/bookings/new?packageId=${packageData._id}`}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#d5a653] px-6 py-4 font-bold text-black transition hover:bg-[#e8bd72]"
            >
              <CalendarDays size={19} />
              Request Booking
              <ArrowRight size={19} />
            </Link>

            <p className="mt-4 text-center text-xs leading-6 text-zinc-500">
              Submit your event requirements and wait for the
              catering manager&apos;s decision.
            </p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="mt-20">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a653]">
              What&apos;s Included
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Package Menu
            </h2>
            <p className="mt-3 text-sm text-zinc-400">
              Explore the food items included in this catering package.
            </p>
          </div>

          {packageData.menuItems?.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {packageData.menuItems.map((item, index) => (
                <article
                  key={`${packageData._id}-${item.name}-${index}`}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414] transition hover:border-[#d5a653]/30"
                >
                  <MenuItemImage item={item} />

                  <div className="p-5">
                    <span className="text-xs font-medium text-[#d5a653]">
                      {item.category}
                    </span>

                    <h3 className="mt-2 text-lg font-semibold">
                      {item.name}
                    </h3>

                    {item.description && (
                      <p className="mt-2 text-sm leading-6 text-zinc-400">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
                      <CheckCircle2 size={15} />
                      Included in package
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#141414] py-14 text-center text-zinc-500">
              No menu items available.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}