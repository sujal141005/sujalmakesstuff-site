"use client";

import { motion, type Variants } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

const CheckIcon = ({ className }: { className?: string }) => (
  <Check className={className} strokeWidth={3} />
);

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export function PricingTiers({
  title,
  subtitle,
  plans,
}: {
  title: string;
  subtitle?: string;
  plans: PricingTier[];
}) {
  return (
    <div className="w-full">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <h3 className="text-2xl font-bold tracking-tight text-neutral-50 md:text-3xl">
          {title}
        </h3>
        {subtitle && <p className="mt-3 text-neutral-400">{subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{
              y: -8,
              scale: 1.03,
              boxShadow: "0 24px 48px -16px rgba(0,0,0,0.55)",
              transition: { duration: 0.25, ease: "easeOut" },
            }}
            className={cn(
              "relative flex flex-col rounded-xl border bg-neutral-800/50 p-6 shadow-sm",
              plan.popular ? "border-primary/50 ring-1 ring-primary/30" : "border-neutral-800"
            )}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                Most Popular
              </span>
            )}
            <h4 className="text-base font-semibold text-neutral-50">{plan.name}</h4>
            <p className="mt-1 text-sm text-neutral-400">{plan.description}</p>
            <p className="mt-5 text-2xl font-bold tracking-tight text-neutral-50">
              {plan.price}
            </p>
            <ul className="mt-5 flex flex-1 flex-col gap-2.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-neutral-400">
                  <CheckIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                  {feature}
                </li>
              ))}
            </ul>
            <ButtonLink
              href="#contact"
              variant={plan.popular ? "primary" : "outline"}
              size="sm"
              className="mt-6 w-full"
            >
              Get a Quote
            </ButtonLink>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export interface RateRow {
  label: string;
  rate: string;
}

const rowListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const rowVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.25, 0.4, 0.25, 1] as const } },
};

export function RateTable({
  title,
  subtitle,
  rows,
  note,
}: {
  title: string;
  subtitle?: string;
  rows: RateRow[];
  note?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold tracking-tight text-neutral-50 md:text-3xl">
          {title}
        </h3>
        {subtitle && <p className="mt-3 text-neutral-400">{subtitle}</p>}
      </div>

      <motion.div
        variants={rowListVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-800/50 shadow-sm"
      >
        {rows.map((row, index) => (
          <motion.div
            key={row.label}
            variants={rowVariants}
            whileHover={{ backgroundColor: "rgba(255,255,255,0.03)" }}
            className={cn(
              "flex items-center justify-between gap-4 px-6 py-4",
              index !== rows.length - 1 && "border-b border-neutral-800"
            )}
          >
            <span className="text-sm font-medium text-neutral-300">{row.label}</span>
            <span className="text-sm font-semibold text-neutral-50">{row.rate}</span>
          </motion.div>
        ))}
      </motion.div>

      {note && <p className="mt-4 text-center text-sm text-neutral-500">{note}</p>}

      <div className="mt-6 text-center">
        <ButtonLink href="#contact" size="sm">
          Get a Quote
        </ButtonLink>
      </div>
    </div>
  );
}
