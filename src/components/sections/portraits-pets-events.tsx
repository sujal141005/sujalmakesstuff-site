"use client";

import { motion } from "framer-motion";
import { UserRound, PawPrint, PartyPopper } from "lucide-react";
import { ServiceCards, type Service } from "@/components/services-card";
import { RateTable, type RateRow } from "@/components/animated-glassy-pricing";

const services: Service[] = [
  {
    number: "01",
    title: "Portrait Photography",
    description:
      "Individual and family portrait sessions, on location or at a studio spot of your choice.",
    icon: UserRound,
  },
  {
    number: "02",
    title: "Pet Photography",
    description:
      "Patient, pet-first sessions that capture personality without the stress of a studio.",
    icon: PawPrint,
  },
  {
    number: "03",
    title: "Event Photo & Video",
    description:
      "Coverage for birthdays, engagements, and gatherings — stills and video, as long as you need.",
    icon: PartyPopper,
  },
];

const rows: RateRow[] = [
  { label: "Portrait session", rate: "$150–250" },
  { label: "Pet / family session", rate: "$150–250" },
  { label: "Event coverage", rate: "$150–200 / hr" },
  { label: "Full-day event", rate: "$600–1,000+" },
];

export function PortraitsPetsEventsSection() {
  return (
    <section id="portraits" className="border-t border-neutral-800 bg-neutral-900 py-14 sm:py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 md:mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Portraits, Pets &amp; Events
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-50 sm:text-3xl md:text-4xl">
            Moments worth keeping
          </h2>
          <p className="mt-3 text-sm text-neutral-400 sm:mt-4 sm:text-base">
            Relaxed, personal sessions for people, pets, and the events that
            bring them together.
          </p>
        </motion.div>

        <ServiceCards services={services} />

        <div className="mt-12 sm:mt-16 md:mt-20">
          <RateTable
            title="Session rates"
            subtitle="Final pricing depends on session length and location."
            rows={rows}
          />
        </div>
      </div>
    </section>
  );
}
