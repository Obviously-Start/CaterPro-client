
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Sparkles,
  Gem,
  CalendarDays,
  Handshake,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#0B0B0B] lg:min-h-[740px]">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1643146001775-92cab5e7a88a?q=90&w=2000&auto=format&fit=crop"
          alt="Elegant catering and event celebration"
          className="h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Image Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/65 to-black/20" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

      {/* Content */}
      <div className="container-custom relative z-20 w-full py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl"
        >

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D5A653]/40 bg-black/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E8B968] backdrop-blur-md sm:text-sm">
            <Sparkles size={16} />
            Premium Catering Experiences
          </div>

          {/* Heading */}
          <h1 className="text-[42px] font-extrabold leading-[1.13] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Every Occasion
            <br />
            Deserves
            <br />
            <span className="text-[#E8B968]">
              Extraordinary Taste.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
            From intimate celebrations to grand events, discover
            exceptional catering packages crafted to make every
            moment unforgettable.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center">

            {/* Primary Button */}
            <Link
              href="/packages"
              className="group inline-flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#D5A653] px-7 text-sm font-bold text-[#17110A] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#EBC47C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC47C] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-[230px]"
            >
              Explore Catering Services
              <ArrowRight
                size={19}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary Button */}
            <Link
              href="/register"
              className="inline-flex h-14 w-full items-center justify-center rounded-lg border border-white/60 bg-black/35 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D5A653] hover:bg-[#D5A653] hover:text-[#17110A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EBC47C] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-[230px]"
            >
              Become a Catering Partner
            </Link>

          </div>

          {/* Highlights */}
          <div className="mt-12 grid grid-cols-1 gap-5 border-t border-white/20 pt-7 sm:grid-cols-3 sm:gap-6">

            <div className="flex items-center gap-3">
              <Gem size={25} className="shrink-0 text-[#E8B968]" />
              <div>
                <p className="text-sm font-bold text-white">
                  Premium Quality
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Quality Catering
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays size={25} className="shrink-0 text-[#E8B968]" />
              <div>
                <p className="text-sm font-bold text-white">
                  Every Occasion
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Made Special
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Handshake size={25} className="shrink-0 text-[#E8B968]" />
              <div>
                <p className="text-sm font-bold text-white">
                  Easy Booking
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Simple & Reliable
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 z-30 h-[2px] w-full bg-gradient-to-r from-transparent via-[#D5A653] to-transparent" />

    </section>
  );
}
