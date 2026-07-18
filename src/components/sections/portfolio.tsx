"use client";

import { motion } from "framer-motion";
import { PortfolioGallery } from "@/components/parallax-floating";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative bg-warm-50 py-14 sm:py-20 md:py-32">
      {/* Continues the taper the transition zone hands off, instead of an
          abrupt cut to flat cream right at the section boundary. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[22vh] bg-gradient-to-b from-[#f0e2c4] to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Portfolio
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-warm-900 sm:text-3xl md:text-4xl">
            Recent work
          </h2>
          <p className="mt-3 text-sm text-warm-600 sm:mt-4 sm:text-base">
            A sample of real estate, portrait, pet, and event work. Hover to
            preview, click to expand.
          </p>
        </motion.div>

        <PortfolioGallery />
      </div>
    </section>
  );
}
