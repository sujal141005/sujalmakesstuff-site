"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

const BASE_SHADOW = "0 8px 32px 0 rgba(0,0,0,0.35)";

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  tone = "border-white/[0.12] bg-white/[0.04]",
  glow,
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  tone?: string;
  glow?: string;
}) {
  const boxShadow = glow ? `${BASE_SHADOW}, ${glow}` : BASE_SHADOW;
  return (
    <motion.div
      initial={{ opacity: 0, y: -100, rotate: rotate - 12 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{
        duration: 1.8,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96] as const,
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{ y: [0, 14, 0] }}
        transition={{
          duration: 11,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{ width, height }}
        className="relative"
      >
        <div
          style={{ boxShadow }}
          className={cn("absolute inset-0 rounded-[2rem] border backdrop-blur-[2px]", tone)}
        />
      </motion.div>
    </motion.div>
  );
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.3 + i * 0.18, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export function HeroGeometric() {
  return (
    <section className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-neutral-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(0,135,62,0.18),transparent)]" />

      <div className="absolute inset-0 overflow-hidden">
        <ElegantShape
          delay={0.2}
          width={480}
          height={120}
          rotate={9}
          tone="border-primary/50 bg-primary/[0.16]"
          glow="0 0 40px 0 rgba(0,135,62,0.25)"
          className="left-[-10%] top-[12%] md:left-[-4%] md:top-[16%]"
        />
        <ElegantShape
          delay={0.35}
          width={360}
          height={90}
          rotate={-12}
          tone="border-white/[0.22] bg-white/[0.08]"
          className="right-[-8%] top-[64%] md:right-[-2%] md:top-[70%]"
        />
        <ElegantShape
          delay={0.3}
          width={220}
          height={60}
          rotate={-6}
          tone="border-accent/60 bg-accent/[0.14]"
          glow="0 0 32px 0 rgba(34,197,94,0.25)"
          className="bottom-[6%] left-[4%] md:left-[9%]"
        />
        <ElegantShape
          delay={0.45}
          width={150}
          height={42}
          rotate={16}
          tone="border-white/[0.22] bg-white/[0.08]"
          className="right-[14%] top-[6%] md:right-[20%]"
        />
        <ElegantShape
          delay={0.5}
          width={110}
          height={32}
          rotate={-20}
          tone="border-primary/40 bg-primary/[0.1]"
          className="left-[20%] top-[4%] md:left-[26%]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 sm:py-20 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            custom={0}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-1.5 backdrop-blur-sm sm:mb-8"
          >
            <Camera className="h-3.5 w-3.5 text-primary" strokeWidth={2.5} />
            <span className="text-sm font-medium tracking-wide text-neutral-300">
              GTA-based media &amp; 3D printing studio
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mb-4 text-3xl font-bold leading-tight tracking-tight text-neutral-50 sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Photography, video &amp; drone work —
            <br />
            <span className="text-primary">plus custom 3D prints</span>, done fast
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-neutral-400 sm:mb-10 sm:text-base md:text-lg"
          >
            Real estate media, portraits, pets, and events shot across the GTA —
            paired with in-house custom 3D printing on Bambu Lab hardware for
            parts, props, and gifts.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUpVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <ButtonLink href="#contact" size="lg">
              Get a Quote
            </ButtonLink>
            <ButtonLink href="#real-estate" variant="outline" size="lg">
              See Services
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-neutral-900/60" />
    </section>
  );
}
