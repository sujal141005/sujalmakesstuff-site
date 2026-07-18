"use client";

import * as React from "react";
import { motion, useMotionValue, animate, type Variants, type PanInfo } from "framer-motion";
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

// Shared card content for both the desktop grid and the mobile carousel
// slide — only the outer wrapper (motion props, sizing) differs between them.
function PricingCardBody({ plan }: { plan: PricingTier }) {
  return (
    <>
      {plan.popular && (
        <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h4 className="text-base font-semibold text-neutral-50">{plan.name}</h4>
      <p className="mt-1 text-sm text-neutral-400">{plan.description}</p>
      <p className="mt-3 text-xl font-bold tracking-tight text-neutral-50 sm:mt-4 sm:text-2xl md:mt-5">
        {plan.price}
      </p>
      <ul className="mt-3 flex flex-1 flex-col gap-2 sm:mt-4 md:mt-5 md:gap-2.5">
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
        className="mt-4 w-full sm:mt-5 md:mt-6"
      >
        Get a Quote
      </ButtonLink>
    </>
  );
}

const SNAP_TRANSITION = { type: "spring", stiffness: 300, damping: 30 } as const;

// Mobile-only (rendered `sm:hidden`, parallel to the `hidden sm:grid` desktop
// layout below): one card per slide instead of the desktop grid, since
// stacking every tier vertically on a narrow screen made these sections
// much longer than they needed to be.
//
// Drag-driven rather than swipe-detected: `x` is a motion value shared with
// the track's `drag="x"`, so the track follows the finger 1:1 while dragging
// (with elastic give past the first/last card). onDragEnd projects where
// momentum would carry the drag (offset + velocity, not a fixed distance
// threshold) to pick the nearest card, then springs there from whatever
// position the finger let go at.
function PricingCarousel({ plans }: { plans: PricingTier[] }) {
  const initialIndex = Math.max(
    0,
    plans.findIndex((plan) => plan.popular)
  );
  const [index, setIndex] = React.useState(initialIndex);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(0);
  const x = useMotionValue(0);

  React.useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Keep the track aligned with the current card when the viewport is
  // resized — snap instantly, no spring, since this isn't a user drag.
  React.useEffect(() => {
    if (!width) return;
    x.set(-index * width);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);

  const snapTo = (i: number) => {
    const clamped = Math.min(Math.max(i, 0), plans.length - 1);
    setIndex(clamped);
    animate(x, -clamped * width, SNAP_TRANSITION);
  };

  const onDragEnd = (_event: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    if (!width) return;
    // Project where the drag would land half a beat after release so a
    // fast flick can carry across a card even with a small offset, while a
    // slow deliberate drag snaps purely on how far the card has moved.
    const projected = info.offset.x + info.velocity.x * 0.2;
    const deltaCards = Math.round(-projected / width);
    snapTo(index + deltaCards);
  };

  return (
    <div className="sm:hidden">
      {/* pt-4 gives the "Most Popular" badge (positioned `-top-3` relative to
          the card) room to sit above the card without being clipped — this
          wrapper needs overflow-hidden on the x-axis to mask the sliding
          track, which also clips the y-axis unless padded. */}
      <div ref={containerRef} className="overflow-hidden pt-4">
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -(plans.length - 1) * width, right: 0 }}
          dragElastic={0.2}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {plans.map((plan) => (
            <div key={plan.name} className="w-full shrink-0 px-1">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-xl border bg-neutral-800/50 p-4 shadow-sm",
                  plan.popular ? "border-primary/50 ring-1 ring-primary/30" : "border-neutral-800"
                )}
              >
                <PricingCardBody plan={plan} />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {plans.map((plan, i) => (
          <button
            key={plan.name}
            type="button"
            onClick={() => snapTo(i)}
            aria-label={`Go to ${plan.name} slide`}
            aria-current={i === index}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-5 bg-primary" : "w-2 bg-neutral-700"
            )}
          />
        ))}
      </div>
    </div>
  );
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
      <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-8 md:mb-10">
        <h3 className="text-xl font-bold tracking-tight text-neutral-50 sm:text-2xl md:text-3xl">
          {title}
        </h3>
        {subtitle && <p className="mt-2 text-sm text-neutral-400 sm:mt-3 sm:text-base">{subtitle}</p>}
      </div>

      <PricingCarousel plans={plans} />

      <div className="hidden sm:grid sm:grid-cols-2 sm:gap-4 md:gap-5 lg:grid-cols-5">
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
              "relative flex flex-col rounded-xl border bg-neutral-800/50 p-4 shadow-sm sm:p-5 md:p-6",
              plan.popular ? "border-primary/50 ring-1 ring-primary/30" : "border-neutral-800"
            )}
          >
            <PricingCardBody plan={plan} />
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
      <div className="mb-6 text-center sm:mb-7 md:mb-8">
        <h3 className="text-xl font-bold tracking-tight text-neutral-50 sm:text-2xl md:text-3xl">
          {title}
        </h3>
        {subtitle && <p className="mt-2 text-sm text-neutral-400 sm:mt-3 sm:text-base">{subtitle}</p>}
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
              "flex items-center justify-between gap-4 px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4",
              index !== rows.length - 1 && "border-b border-neutral-800"
            )}
          >
            <span className="text-sm font-medium text-neutral-300">{row.label}</span>
            <span className="text-sm font-semibold text-neutral-50">{row.rate}</span>
          </motion.div>
        ))}
      </motion.div>

      {note && <p className="mt-4 text-center text-sm text-neutral-500">{note}</p>}

      <div className="mt-4 text-center sm:mt-5 md:mt-6">
        <ButtonLink href="#contact" size="sm">
          Get a Quote
        </ButtonLink>
      </div>
    </div>
  );
}
