"use client";

import { motion } from "framer-motion";
import { Camera, Video, Drone } from "lucide-react";
import { ServiceCards, type Service } from "@/components/services-card";
import { PricingTiers, type PricingTier } from "@/components/animated-glassy-pricing";

const services: Service[] = [
  {
    number: "01",
    title: "Photography",
    description:
      "HDR interior and exterior stills that make listings stand out on the MLS and social feeds.",
    icon: Camera,
  },
  {
    number: "02",
    title: "Videography",
    description:
      "Cinematic walkthroughs and short-form cuts built for listing sites, Instagram, and YouTube.",
    icon: Video,
  },
  {
    number: "03",
    title: "Drone & FPV",
    description:
      "Aerial stills and FPV flythroughs that show off lot size, location, and the full property.",
    icon: Drone,
  },
];

const plans: PricingTier[] = [
  {
    name: "Basic Photo",
    price: "$150–200",
    description: "Photo-only listings",
    features: ["20–25 HDR photos", "MLS-ready exports", "24–48hr delivery"],
  },
  {
    name: "Standard Listing",
    price: "$250–300",
    description: "The most common package",
    features: ["30–35 HDR photos", "Twilight-ready", "MLS-ready exports"],
  },
  {
    name: "Photo + Drone",
    price: "$350–400",
    description: "Photos with aerial coverage",
    features: ["30+ HDR photos", "Aerial photo set", "MLS-ready exports"],
  },
  {
    name: "Full Media",
    price: "$450–600",
    description: "Photo, video & drone combined",
    features: ["Photos + aerial stills", "Cinematic walkthrough", "Social media cuts"],
    popular: true,
  },
  {
    name: "Luxury / Premium",
    price: "$600+",
    description: "High-end & large properties",
    features: ["Full media package", "Twilight photography", "Priority scheduling"],
  },
];

export function RealEstateMediaSection() {
  return (
    <section id="real-estate" className="bg-neutral-900 py-14 sm:py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Real Estate Media
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-50 sm:text-3xl md:text-4xl">
            Listings that sell themselves
          </h2>
          <p className="mt-3 text-sm text-neutral-400 sm:mt-4 sm:text-base">
            Photography, videography, and drone/FPV coverage for agents and
            homeowners across the GTA.
          </p>
        </motion.div>

        <ServiceCards services={services} />

        <div className="mt-12 sm:mt-16 md:mt-20">
          <PricingTiers
            title="Real estate packages"
            subtitle="Pricing scales with property size and scope — get an exact quote in minutes."
            plans={plans}
          />
        </div>
      </div>
    </section>
  );
}
