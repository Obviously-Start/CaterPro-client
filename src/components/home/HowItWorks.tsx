
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  Search,
  ClipboardList,
  CalendarCheck,
  PartyPopper,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Explore Packages",
    description:
      "Discover premium catering packages and explore menus designed for your special occasion.",
    icon: Search,
  },
  {
    number: "02",
    title: "Make a Booking",
    description:
      "Choose your preferred package and tell us your event date, location, and guest requirements.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Event Preparation",
    description:
      "Your catering manager confirms your booking and carefully prepares everything for your event.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Enjoy & Celebrate",
    description:
      "Enjoy your special day. Once your event is completed, securely pay your full booking amount.",
    icon: PartyPopper,
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full overflow-hidden bg-[#0B0B0B] py-20 sm:py-24 lg:py-28">
      <div className="container-custom">

        {/* Centered Section Heading */}
        <div className="flex w-full justify-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex w-full max-w-3xl flex-col items-center text-center"
          >
            <span className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#D5A653]/30 bg-[#D5A653]/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E8B968]">
              <span className="h-2 w-2 rounded-full bg-[#E8B968]" />
              Simple & Seamless
            </span>

            <h2 className="w-full text-center text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              How CaterPro{" "}
              <span className="text-[#E8B968]">Works</span>
            </h2>

            <p className="mt-6 w-full max-w-[620px] text-center text-sm leading-8 text-white/65 sm:text-base">
              A seamless journey from choosing your perfect catering
              package to celebrating your special moments. We make
              every step effortless.
            </p>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="relative mt-16 grid w-full grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-8 lg:mt-20 lg:grid-cols-4 lg:gap-6">

          {/* Desktop Connecting Line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-transparent via-[#D5A653]/60 to-transparent lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                className="relative z-10 flex w-full flex-col items-center text-center"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#D5A653]/40 bg-[#11100D] text-[#E8B968] transition-all duration-300 hover:border-[#E8B968] hover:bg-[#D5A653]/10">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                <span className="mt-5 text-xs font-bold tracking-[0.25em] text-[#E8B968]">
                  STEP {step.number}
                </span>

                <h3 className="mt-3 text-center text-lg font-bold text-white sm:text-xl">
                  {step.title}
                </h3>

                <p className="mt-3 w-full max-w-[280px] text-center text-sm leading-7 text-white/60">
                  {step.description}
                </p>

                <div className="mt-5 h-[2px] w-10 rounded-full bg-[#D5A653]/60" />
              </motion.div>
            );
          })}
        </div>

        {/* Centered Bottom CTA */}
        <div className="mt-20 flex w-full justify-center sm:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex w-full flex-col items-center text-center"
          >
            <p className="mb-7 w-full text-center text-sm leading-7 text-white/60 sm:text-base">
              Ready to make your next event unforgettable?
            </p>

            <Link
              href="/packages"
              className="primary-button group inline-flex min-h-14 min-w-[245px]"
            >
              Explore Our Packages

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
