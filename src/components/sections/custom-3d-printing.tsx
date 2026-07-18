"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Box, Sparkles, Gift } from "lucide-react";
import { ServiceCards, type Service } from "@/components/services-card";
import { ExpandableGallery } from "@/components/expandable-gallery";
import { LazySplineScene } from "@/components/lazy-spline-scene";
import { ButtonLink } from "@/components/ui/button";
import { framingProgress } from "@/lib/spline-framing";

const services: Service[] = [
  {
    number: "01",
    title: "Custom Parts & Replacements",
    description:
      "Functional replacement parts and one-off hardware, printed to spec on Bambu Lab machines.",
    icon: Box,
  },
  {
    number: "02",
    title: "Miniatures & Props",
    description:
      "Detailed miniatures, tabletop terrain, and cosplay props with clean layer lines and fine detail.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Gifts & Prototypes",
    description:
      "Personalized gifts and rapid prototypes — from concept file to printed part in days, not weeks.",
    icon: Gift,
  },
];

// Glow center as a % of the row width — tracks the same framingProgress
// curve as the robot's own world-space offset (splite.tsx) so the two stay
// visually aligned at every screen width instead of drifting apart. 50% is
// dead-center (matches the robot's centered framing on narrow screens), 68%
// is the robot's desktop-tuned right-of-center position.
const GLOW_X_MIN = 50;
const GLOW_X_MAX = 68;

export function Custom3DPrintingSection() {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const [glowX, setGlowX] = React.useState(GLOW_X_MIN);

  React.useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (!width) return;
      const t = framingProgress(width);
      setGlowX(GLOW_X_MIN + t * (GLOW_X_MAX - GLOW_X_MIN));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="printing"
      className="relative border-t border-neutral-800 bg-neutral-900 py-14 sm:py-20 md:py-32"
    >
      {/* Tapers toward the warm tone the gradient transition zone picks up
          from, so the handoff starts well before the dedicated zone begins —
          tall enough that it's already visibly darkening through the
          pricing block above, not just the last sliver of the section. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[65vh] bg-gradient-to-b from-transparent to-[#181310]" />

      {/* Full-bleed row: a direct child of <section> (not nested inside the
          max-w-6xl content wrapper below), so its absolute inset-0 children
          span the section's true full width — genuinely edge to edge,
          rather than clipped to the constrained content column. Text is
          layered on top in its own max-w-6xl wrapper so it still lines up
          with the rest of the page's content column. */}
      <motion.div
        ref={rowRef}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative mb-12 h-[340px] overflow-hidden sm:mb-16 sm:h-[420px] md:mb-20 md:h-[560px] lg:h-[600px]"
      >
        {/* Glow painted first (behind, z-0) so it sits behind the robot
            instead of washing over it. ellipse + closest-side gives each
            axis its own radius sized to the nearest edge in that direction,
            so the fade completes before any edge at any viewport width — a
            `circle` (the default) sizes its single radius to the box's
            farthest corner, which in a wide-short box is dominated by the
            diagonal reach and stays fully opaque well past the top/bottom
            edges, clipping in a hard rectangle instead of fading. Center
            X is computed from the same width the canvas offset tracks. */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: `radial-gradient(ellipse closest-side at ${glowX}% 45%, rgba(0,135,62,0.32), transparent)`,
          }}
        />

        {/* Full width/height of the section — no fixed-size box, so cursor
            interactivity spans the whole section horizontally with no
            boundary. The scene's own background is genuinely transparent
            (setBackgroundColor call in splite.tsx), confirmed by isolating
            it from the glow, so it needs no masking of its own. */}
        <div className="absolute inset-0 z-10">
          <LazySplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="h-full w-full"
          />
        </div>

        <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-6xl px-4 md:px-6">
          {/* Narrowed at mobile widths so the column itself doesn't reach
              into where the robot sits — widens back out at sm/md once
              there's enough room for both. */}
          <div className="relative flex max-w-[160px] flex-col justify-center sm:max-w-xs md:max-w-md">
            {/* This is the actual legibility guarantee, not just a nicety:
                the scene's idle animation swings the robot's arm well past
                its torso, so the offset/width fixes reduce overlap but
                can't eliminate it in every pose without cropping the model.
                Verified text stays fully readable through this even where
                the arm crosses behind it. Fades out rightward so it doesn't
                read as a hard-edged box. */}
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 bg-gradient-to-r from-neutral-900/90 via-neutral-900/60 to-transparent" />
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Custom 3D Printing
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-neutral-50 sm:text-3xl md:text-4xl">
              From file to part, fast
            </h2>
            <p className="mt-3 text-sm text-neutral-400 sm:mt-4 sm:text-base">
              In-house printing on a Bambu Lab A1, Mini, and X2D — parts,
              props, and gifts printed to spec.
            </p>
          </div>
        </div>
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <ServiceCards services={services} />

        <div className="mx-auto mt-12 max-w-2xl text-center sm:mt-16 md:mt-20">
          <h3 className="text-xl font-bold tracking-tight text-neutral-50 sm:text-2xl md:text-3xl">
            Printing rates
          </h3>
          <p className="mt-3 text-3xl font-bold tracking-tight text-neutral-50 sm:mt-4 sm:text-4xl md:mt-5 md:text-5xl">
            Starting at $15
          </p>
          <p className="mt-2 text-sm text-neutral-400 sm:mt-3 sm:text-base md:mt-4">
            Exact pricing depends on your project — tell me about it below
            for a custom quote.
          </p>
          <div className="mt-4 sm:mt-5 md:mt-6">
            <ButtonLink href="#contact" size="sm">
              Get a Quote
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 md:mt-20">
          <ExpandableGallery />
        </div>
      </div>
    </section>
  );
}
