"use client";

import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import React, { useState, useId, useRef } from "react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  rotation?: number;
  x?: number;
  y?: number;
  zIndex?: number;
}

// First three are the fanned teaser stack (rotation/x/y/zIndex position
// them, left to right); the rest only ever render in the expanded grid.
const PHOTOS: GalleryPhoto[] = [
  {
    id: "skull-castle",
    src: "/media/3d/IMG_9169.JPEG",
    caption: "Skull Castle Build",
    rotation: -15,
    x: -90,
    y: 10,
    zIndex: 10,
  },
  {
    id: "toronto-skyline",
    src: "/media/3d/IMG_4236.JPEG",
    caption: "Custom Toronto Skyline Model",
    rotation: -3,
    x: -10,
    y: -15,
    zIndex: 20,
  },
  {
    id: "winged-creature",
    src: "/media/3d/IMG_1329.JPEG",
    caption: "Custom Large Scale Sculpture",
    rotation: 12,
    x: 75,
    y: 5,
    zIndex: 30,
  },
  {
    id: "spiky-dragon",
    src: "/media/3d/IMG_1338.JPEG",
    caption: "Large-Scale Multi-Part Build",
  },
  {
    id: "bear-skeleton",
    src: "/media/3d/IMG_1340.JPEG",
    caption: "Large-Scale Single-Plate Print",
  },
  {
    id: "sterilwize-cards",
    src: "/media/3d/IMG_3354.JPEG",
    caption: "Custom PCB Case Order",
  },
  {
    id: "agentforce-sign",
    src: "/media/3d/IMG_2153.JPEG",
    caption: "Custom Branded Display",
  },
  {
    id: "linkedin-collision",
    src: "/media/3d/IMG_9257.JPEG",
    caption: "Custom 2x6 Frame",
  },
  {
    id: "hopper-robot",
    src: "/media/3d/IMG_5542.JPEG",
    caption: "Competition Robot Build",
  },
  {
    id: "ball-balancing-robot",
    src: "/media/3d/IMG_3058.JPEG",
    caption: "Ball-Balancing Robot",
  },
  {
    id: "manga-print",
    src: "/media/3d/IMG_4836.JPEG",
    caption: "Custom Manga Print",
  },
  {
    id: "pokemon-lightbox",
    src: "/media/3d/IMG_4305.JPG",
    caption: "Custom Pokémon Lightbox",
  },
  {
    id: "cat-vase-roses",
    src: "/media/3d/IMG_9712.JPEG",
    caption: "Cat Vase with Roses",
  },
  {
    id: "photo-frame",
    src: "/media/3d/IMG_3309.JPEG",
    caption: "Custom Photo Frame",
  },
  {
    id: "battery-pack",
    src: "/media/3d/IMG_3605.JPEG",
    caption: "Custom ASA Battery Pack",
  },
];

const transition = {
  type: "spring",
  stiffness: 160,
  damping: 18,
  mass: 1,
} as const;

// Softer/quicker spring than the layout `transition` above — used only for
// the hover-triggered scale/y/shadow pop, so switching hover between cards
// feels like an eased "soft start" rather than an instant snap.
const hoverTransition = {
  type: "spring",
  stiffness: 320,
  damping: 26,
  mass: 0.9,
} as const;

export function ExpandableGallery() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const layoutGroupId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useOutsideClick(containerRef, () => {
    if (isExpanded) {
      setIsExpanded(false);
    }
  });

  // The expanded grid is much taller than the collapsed teaser stack, but
  // the scroll position doesn't otherwise move — without this, expanding
  // while the teaser sits low in the viewport pushes the "Go back" button
  // and the first grid row above the fold, so the reveal reads as opening
  // from the bottom (you only see whatever now-shifted content lands where
  // you were already looking) instead of from the top.
  React.useEffect(() => {
    if (isExpanded) {
      wrapperRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [isExpanded]);

  return (
    <div
      ref={wrapperRef}
      className="relative flex w-full flex-col items-center justify-start overflow-hidden px-4 md:px-8"
    >
      <LayoutGroup id={layoutGroupId}>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
          <div className="mb-2 flex h-12 w-full items-center justify-between px-4">
            <AnimatePresence>
              {isExpanded && (
                <motion.button
                  key="back-button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onClick={() => setIsExpanded(false)}
                  className="group z-50 flex items-center gap-2 text-neutral-400 transition-all hover:text-neutral-50"
                >
                  <div className="rounded-full bg-neutral-800 p-2 text-neutral-100 transition-colors group-hover:bg-neutral-700">
                    <HugeiconsIcon icon={ArrowLeft01Icon} width={20} height={20} />
                  </div>
                  <span className="font-medium">Go back</span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.div
            ref={containerRef}
            layout
            className={cn(
              "relative w-full",
              isExpanded
                ? "grid grid-cols-2 gap-6 px-4 md:gap-8 lg:grid-cols-3"
                : "flex flex-col items-center justify-start pt-4"
            )}
            transition={transition}
          >
            <div
              className={cn(
                "relative",
                isExpanded
                  ? "contents"
                  : "mb-8 flex h-[480px] w-full items-center justify-center"
              )}
            >
              {PHOTOS.map((photo, index) => {
                const isPrimary = index < 3;
                if (!isPrimary && !isExpanded) return null;

                const isHovered = !isExpanded && hoveredId === photo.id;

                return (
                  <motion.div
                    key={`card-${photo.id}`}
                    layoutId={`card-container-${photo.id}`}
                    layout
                    // No `initial` — cards render directly at their `animate`
                    // target on mount instead of fading in from opacity 0.
                    // The previous opacity/scale entrance depended on
                    // Framer's JS finishing its first animation frame; if
                    // hydration was ever delayed (e.g. by the heavy Spline
                    // scene elsewhere on this page competing for the main
                    // thread), the cards could get stuck at their `initial`
                    // state indefinitely — invisible, even though the <img>
                    // elements were present and fully loaded in the DOM.
                    // Nothing here depends on an animation actually
                    // completing to become visible.
                    animate={{
                      x: !isExpanded ? photo.x || 0 : 0,
                      y: !isExpanded ? photo.y || 0 : 0,
                      rotate: !isExpanded ? photo.rotation || 0 : 0,
                      zIndex: !isExpanded
                        ? isHovered
                          ? 50
                          : photo.zIndex || index
                        : 10,
                    }}
                    transition={transition}
                    onHoverStart={() => !isExpanded && setHoveredId(photo.id)}
                    onHoverEnd={() =>
                      setHoveredId((current) => (current === photo.id ? null : current))
                    }
                    // Deliberately carries no visual styling (no background,
                    // border, or overflow-hidden) and never changes size,
                    // shape, or position on hover — only zIndex, which is
                    // paint-order only and can't affect geometry. This is
                    // what pointer events actually hit-test against, so its
                    // footprint has to stay exactly what it is at rest;
                    // otherwise a hovered card's hitbox can grow into a
                    // neighboring card's space and steal its clicks (the
                    // original bug). All the visual "pop" — scale, lift,
                    // shadow — lives on the pointer-events-none inner layer
                    // below, which is free to move/grow without affecting
                    // what's actually clickable.
                    className={cn(
                      "cursor-pointer",
                      isExpanded
                        ? "relative aspect-square"
                        : "absolute h-52 w-52 md:h-72 md:w-72"
                    )}
                    onClick={() => !isExpanded && setIsExpanded(true)}
                  >
                    <motion.div
                      layoutId={`image-inner-${photo.id}`}
                      layout="position"
                      animate={
                        !isExpanded
                          ? {
                              scale: isHovered ? 1.06 : 1,
                              y: isHovered ? -10 : 0,
                              boxShadow: isHovered
                                ? "0 28px 54px -14px rgba(0,0,0,0.6)"
                                : "0 20px 50px -14px rgba(0,0,0,0.35)",
                            }
                          : { scale: 1 }
                      }
                      transition={hoverTransition}
                      className={cn(
                        "pointer-events-none relative h-full w-full overflow-hidden bg-neutral-800",
                        isExpanded
                          ? "rounded-[2rem] border-4 border-neutral-900 shadow-lg md:rounded-[3rem] md:border-[6px]"
                          : "rounded-[2.5rem] border-[6px] border-neutral-900 md:rounded-[3rem]"
                      )}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.caption}
                        fill
                        className="pointer-events-none select-none object-cover"
                        sizes={isExpanded ? "(max-width: 1024px) 50vw, 33vw" : "288px"}
                      />
                      {/* Always-visible caption — the alt text alone isn't
                          shown anywhere on screen, and print names aren't
                          obvious from the photo alone. */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-2.5 pt-8">
                        <span className="block text-[11px] font-medium leading-tight text-white sm:text-xs">
                          {photo.caption}
                        </span>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            <AnimatePresence>
              {!isExpanded && (
                <motion.div
                  key="stack-content"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="max-w-2xl space-y-6 text-center"
                >
                  <h3 className="text-2xl font-bold tracking-tight text-neutral-50 md:text-3xl">
                    See the prints, not just the price list
                  </h3>
                  <p className="text-neutral-400">
                    A look at recent parts, miniatures, and gifts — from file
                    to finished print.
                  </p>

                  <div className="flex justify-center">
                    <Button onClick={() => setIsExpanded(true)} className="group px-8 py-6 font-normal">
                      View more prints
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="transition-transform group-hover:translate-x-1"
                        width={20}
                        height={20}
                      />
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </LayoutGroup>
    </div>
  );
}

export default ExpandableGallery;
