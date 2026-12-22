
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  Headphones,
  CalendarDays,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [notice, setNotice] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setNotice(
      "Your message form is ready. Message delivery will be available after backend integration."
    );
  };

  return (
    <main className="min-h-screen bg-[#0B0B0B] text-white">
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#D5A653]">
              Get In Touch
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Let&apos;s Make Your
              <span className="block text-[#D5A653]">
                Event Memorable.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
              Have questions about our catering services? We are here to
              help you plan an exceptional experience for your special event.
            </p>

            <Link
              href="/packages"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#D5A653] px-7 py-3.5 font-semibold text-black transition hover:bg-[#EBC47C]"
            >
              Explore Packages
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D5A653]">
            Contact Information
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            How Can We Help You?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-400">
            Whether you are planning an event or exploring our services,
            choose the option that best matches your needs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: "General Enquiries",
              description:
                "Questions about our catering packages, menus, and services.",
              link: "/packages",
              linkText: "Explore Services",
            },
            {
              icon: Headphones,
              title: "Booking Support",
              description:
                "Need help with an existing booking or event requirements?",
              link: "/dashboard/customer/bookings",
              linkText: "My Bookings",
            },
            {
              icon: CalendarDays,
              title: "Event Planning",
              description:
                "Find a catering package that matches your upcoming event.",
              link: "/packages",
              linkText: "Find a Package",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-xl border border-white/10 bg-[#141414] p-8 transition hover:-translate-y-1 hover:border-[#D5A653]/50"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#D5A653]/10 text-[#D5A653]">
                  <Icon size={27} />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mb-6 min-h-[55px] leading-7 text-gray-400">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#D5A653] transition hover:gap-3"
                >
                  {item.linkText}
                  <ArrowRight size={16} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#D5A653]">
              Send Us a Message
            </p>

            <h2 className="text-3xl font-bold leading-tight md:text-5xl">
              We Would Love to
              <span className="block text-[#D5A653]">
                Hear From You.
              </span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-400">
              Tell us about your questions or event requirements. Fill
              out the form and prepare your message for our team.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">Email Support</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    For general questions and enquiries.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">Customer Assistance</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    For booking-related assistance.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[#D5A653]/10 p-3 text-[#D5A653]">
                  <Clock size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">Our Commitment</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    We aim to make your event planning simple and smooth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-white/10 bg-[#191919] p-6 sm:p-9"
          >
            <h3 className="mb-2 text-2xl font-bold">
              Send a Message
            </h3>

            <p className="mb-8 text-sm text-gray-400">
              Complete the fields below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Your Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter your full name"
                  className="w-full rounded-md border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D5A653]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D5A653]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="What is this about?"
                  className="w-full rounded-md border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D5A653]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Your Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-md border border-white/10 bg-[#101010] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-[#D5A653]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 rounded-md bg-[#D5A653] px-6 py-4 font-bold text-black transition hover:bg-[#EBC47C]"
              >
                Prepare Message
                <Send size={18} />
              </button>

              {notice && (
                <p
                  role="status"
                  className="rounded-md border border-[#D5A653]/30 bg-[#D5A653]/10 p-4 text-sm leading-6 text-[#EBC47C]"
                >
                  {notice}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </section>

      {/* Location / CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden rounded-2xl border border-[#D5A653]/20 bg-gradient-to-br from-[#1D1911] to-[#111111] px-7 py-16 text-center md:px-16">
          <MapPin
            size={35}
            className="mx-auto mb-6 text-[#D5A653]"
          />

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D5A653]">
            Start Planning Today
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Your Perfect Event Starts Here.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Discover our catering packages and find the right menu for
            your next celebration, gathering, or corporate event.
          </p>

          <Link
            href="/packages"
            className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#D5A653] px-8 py-4 font-bold text-black transition hover:bg-[#EBC47C]"
          >
            Browse Catering Packages
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
