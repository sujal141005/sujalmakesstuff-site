"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface Service {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ServiceCards({ services }: { services: Service[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {services.map((service, index) => (
        <motion.div
          key={service.title}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.4, 0.25, 1] as const }}
          whileHover={{
            y: -8,
            scale: 1.02,
            boxShadow: "0 24px 48px -16px rgba(0,0,0,0.55)",
            transition: { duration: 0.25, ease: "easeOut" },
          }}
          className="group flex flex-col rounded-xl border border-neutral-800 bg-neutral-800/50 p-4 shadow-sm transition-colors duration-300 hover:border-neutral-700 sm:p-5 lg:p-6"
        >
          <div className="mb-4 flex items-start justify-between sm:mb-5 lg:mb-6">
            <span className="font-mono text-xs text-neutral-500">({service.number})</span>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
              <service.icon className="h-5 w-5" strokeWidth={1.75} />
            </div>
          </div>
          <h3 className="mb-2 text-lg font-semibold tracking-tight text-neutral-50">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-400">{service.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
