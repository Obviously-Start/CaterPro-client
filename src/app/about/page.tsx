
import Link from "next/link";
import {
  ArrowRight,
  Award,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Target,
  Eye,
  Utensils,
  CalendarCheck,
  Users,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Catering Partners",
    description:
      "Connect with trusted catering managers who are committed to delivering quality food and professional service.",
  },
  {
    icon: Utensils,
    title: "Flexible Food Packages",
    description:
      "Explore different catering packages with menus designed for different occasions and guest requirements.",
  },
  {
    icon: Award,
    title: "Transparent Pricing",
    description:
      "View clear per-person package prices and guest limits before submitting your booking request.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking Process",
    description:
      "Submit your event details online and follow your booking progress from your customer dashboard.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Service",
    description:
      "We aim to make finding and booking catering services straightforward and convenient.",
  },
  {
    icon: Sparkles,
    title: "Memorable Experiences",
    description:
      "From family celebrations to corporate gatherings, we help bring people together through food.",
  },
];

const highlights = [
  {
    number: "01",
    title: "Explore",
    description: "Discover catering packages and compare available menus.",
  },
  {
    number: "02",
    title: "Request",
    description: "Share your event date, location and guest requirements.",
  },
  {
    number: "03",
    title: "Confirm",
    description: "Wait for the catering manager to review your request.",
  },
  {
    number: "04",
    title: "Celebrate",
    description: "Enjoy your event with your selected catering service.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0b0b] text-white">
      {/* Hero */}
      <section className="relative border-b border-white/10 bg-[#11100d] px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#d5a653]/10 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#d5a653]/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#d5a653]">
            Get to Know Us
          </p>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
            Bringing People Together,
            <span className="block text-[#d5a653]">
              One Event at a Time.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-8 text-zinc-400 sm:text-base">
            CaterPro makes discovering and booking catering services
            easier. We connect customers with catering professionals
            through a simple and organized booking experience.
          </p>

          <Link
            href="/packages"
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#d5a653] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#e8bd72]"
          >
            Explore Catering Packages
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* About Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:py-28">
        <div className="relative">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85"
              alt="Elegant event dining and catering arrangement"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-5 -right-3 rounded-xl border border-[#d5a653]/30 bg-[#17130f] p-5 shadow-xl sm:-right-5">
            <Sparkles size={25} className="text-[#d5a653]" />
            <p className="mt-2 text-sm font-semibold">Every Event Matters</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
            Who We Are
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
            A Better Way to
            <span className="text-[#d5a653]"> Find Catering.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-zinc-400 sm:text-base">
            CaterPro is a catering service management platform designed
            to simplify the process of finding and booking food services
            for different occasions.
          </p>

          <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
            Customers can explore available packages, review menus,
            understand pricing and submit booking requests. Catering
            managers can manage packages and respond to booking requests
            through their dashboard.
          </p>

          <p className="mt-4 text-sm leading-8 text-zinc-400 sm:text-base">
            Our goal is to create a convenient and transparent connection
            between customers and catering service providers.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="border-y border-white/10 bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
              Our Purpose
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              What Drives CaterPro
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
                <Target size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">Our Mission</h3>

              <p className="mt-4 text-sm leading-8 text-zinc-400">
                To make catering discovery and booking simpler through
                an accessible platform where customers can explore
                packages, understand pricing and manage their event
                requests with confidence.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 bg-[#171717] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653]">
                <Eye size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-bold">Our Vision</h3>

              <p className="mt-4 text-sm leading-8 text-zinc-400">
                To build a convenient and reliable catering management
                experience that helps customers and catering
                professionals connect and organize memorable events.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
            The CaterPro Difference
          </p>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Why Choose CaterPro?
          </h2>

          <p className="mt-5 text-sm leading-7 text-zinc-400">
            Everything you need to discover catering services and
            organize your event booking in one place.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group rounded-2xl border border-white/10 bg-[#141414] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#d5a653]/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d5a653]/10 text-[#d5a653] transition group-hover:bg-[#d5a653] group-hover:text-black">
                  <Icon size={23} />
                </div>

                <h3 className="mt-6 text-lg font-semibold">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-white/10 bg-[#11100d] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a653]">
              Simple and Convenient
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              How CaterPro Works
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#171717] p-7"
              >
                <p className="text-4xl font-bold text-[#d5a653]/40">
                  {step.number}
                </p>

                <h3 className="mt-6 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden px-4 py-24 text-center sm:px-6 lg:px-10">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d5a653]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d5a653]/10 text-[#d5a653]">
            <Users size={27} />
          </div>

          <h2 className="mt-7 text-3xl font-bold leading-tight sm:text-5xl">
            Make Your Next Event
            <span className="block text-[#d5a653]">
              Worth Remembering.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-zinc-400">
            Discover catering packages and take the first step toward
            organizing your next special occasion.
          </p>

          <Link
            href="/packages"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#d5a653] px-7 py-4 text-sm font-bold text-black transition hover:bg-[#e8bd72]"
          >
            Find Your Package
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
