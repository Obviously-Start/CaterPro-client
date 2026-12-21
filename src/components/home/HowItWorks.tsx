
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
    <section className="relative overflow-hidden bg-[#0B0B0B] py-24 sm:py-28 lg:py-32">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#D5A653]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D5A653]/[0.05] blur-[120px]" />

      <div className="container-custom relative z-10">

  
{/* Section Heading */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.7 }}
  className="relative mx-auto mb-20 flex w-full flex-col items-center justify-center text-center"
>
  <div className="mb-7 flex w-full items-center justify-center">
    <span className="h-px w-8 bg-[#D5A653]/70" />
    <span className="mx-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E8B968]">
      Simple & Seamless
    </span>
    <span className="h-px w-8 bg-[#D5A653]/70" />
  </div>

  <h2 className="mx-auto w-full text-center text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
    How CaterPro{" "}
    <span className="text-[#E8B968]">Works</span>
  </h2>

  <p className="mx-auto mt-6 w-full max-w-[650px] text-center text-sm leading-8 text-white/65 sm:text-base">
    A seamless journey from choosing your perfect catering package
    to celebrating your special moments. We make every step effortless.
  </p>
</motion.div>


        {/* Steps */}
        <div className="relative">

          {/* Connecting Line */}
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-gradient-to-r from-transparent via-[#D5A653]/60 to-transparent lg:block" />

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">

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
                  className="group flex flex-col items-center text-center"
                >
                  {/* Icon Circle */}
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#D5A653]/40 bg-[#15130F] shadow-[0_0_35px_rgba(213,166,83,0.06)] transition-all duration-500 group-hover:border-[#E8B968] group-hover:bg-[#D5A653] group-hover:shadow-[0_0_40px_rgba(213,166,83,0.2)]">
                    <Icon
                      size={30}
                      strokeWidth={1.6}
                      className="text-[#E8B968] transition-colors duration-500 group-hover:text-[#0B0B0B]"
                    />
                  </div>

                  {/* Step Number */}
                  <span className="mt-7 text-xs font-bold tracking-[0.25em] text-[#D5A653]">
                    STEP {step.number}
                  </span>

                  {/* Title */}
                  <h3 className="mt-4 text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#E8B968]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 max-w-[270px] text-sm leading-7 text-white/55">
                    {step.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-7 h-[2px] w-10 rounded-full bg-[#D5A653]/50 transition-all duration-500 group-hover:w-20 group-hover:bg-[#E8B968]" />
                </motion.div>
              );
            })}

          </div>
        </div>

        {/* Bottom CTA */}

{/* Bottom CTA */}
{/* Bottom CTA */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="mx-auto mt-20 flex w-full flex-col items-center justify-center text-center"
>
  <p className="mb-7 text-sm text-white/60 sm:text-base">
    Ready to make your next event unforgettable?
  </p>

  <Link
    href="/packages"
    className="primary-button group min-h-14 min-w-[245px]"
  >
    Explore Our Packages
    <ArrowRight
      size={19}
      className="transition-transform duration-300 group-hover:translate-x-1"
    />
  </Link>
</motion.div>


      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#D5A653]/50 to-transparent" />

    </section>
  );
}
