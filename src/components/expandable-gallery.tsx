"use client";

import { motion, AnimatePresence, LayoutGroup, type Variants } from "motion/react";
import React, { useState, useId, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useOutsideClick } from "@/hooks/use-outside-click";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/utils";

interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  // Post-EXIF-rotation dimensions, same convention as the Portfolio
  // section's items (see parallax-floating.tsx) — needed for the lightbox's
  // non-`fill` <Image>, which sizes itself from these instead of `object-cover`
  // cropping to a fixed box.
  width: number;
  height: number;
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
    width: 1536,
    height: 2048,
    rotation: -15,
    x: -90,
    y: 10,
    zIndex: 10,
  },
  {
    id: "toronto-skyline",
    src: "/media/3d/IMG_4236.JPEG",
    caption: "Custom Toronto Skyline Model",
    width: 1536,
    height: 2048,
    rotation: -3,
    x: -10,
    y: -15,
    zIndex: 20,
  },
  {
    id: "winged-creature",
    src: "/media/3d/IMG_1329.JPEG",
    caption: "Custom Large Scale Sculpture",
    width: 1536,
    height: 2048,
    rotation: 12,
    x: 75,
    y: 5,
    zIndex: 30,
  },
  {
    id: "spiky-dragon",
    src: "/media/3d/IMG_1338.JPEG",
    caption: "Large-Scale Multi-Part Build",
    width: 4344,
    height: 5792,
  },
  {
    id: "bear-skeleton",
    src: "/media/3d/IMG_1340.JPEG",
    caption: "Large-Scale Single-Plate Print",
    width: 4344,
    height: 5792,
  },
  {
    id: "sterilwize-cards",
    src: "/media/3d/IMG_3354.JPEG",
    caption: "Custom PCB Case Order",
    width: 1536,
    height: 2048,
  },
  {
    id: "agentforce-sign",
    src: "/media/3d/IMG_2153.JPEG",
    caption: "Custom Branded Display",
    width: 1536,
    height: 2048,
  },
  {
    id: "linkedin-collision",
    src: "/media/3d/IMG_9257.JPEG",
    caption: "Custom 2x6 Frame",
    width: 1536,
    height: 2048,
  },
  {
    id: "hopper-robot",
    src: "/media/3d/IMG_5542.JPEG",
    caption: "Competition Robot Build",
    width: 4000,
    height: 5328,
  },
  {
    id: "ball-balancing-robot",
    src: "/media/3d/IMG_3058.JPEG",
    caption: "Ball-Balancing Robot",
    width: 1536,
    height: 2048,
  },
  {
    id: "manga-print",
    src: "/media/3d/IMG_4836.JPEG",
    caption: "Custom Manga Print",
    width: 1536,
    height: 2048,
  },
  {
    id: "pokemon-lightbox",
    src: "/media/3d/IMG_4305.JPG",
    caption: "Custom Pokémon Lightbox",
    width: 1536,
    height: 2048,
  },
  {
    id: "cat-vase-roses",
    src: "/media/3d/IMG_9712.JPEG",
    caption: "Cat Vase with Roses",
    width: 1536,
    height: 2048,
  },
  {
    id: "photo-frame",
    src: "/media/3d/IMG_3309.JPEG",
    caption: "Custom Photo Frame",
    width: 1536,
    height: 2048,
  },
  {
    id: "battery-pack",
    src: "/media/3d/IMG_3605.JPEG",
    caption: "Custom ASA Battery Pack",
    width: 1536,
    height: 2048,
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

// Same small-offset slide + loop-navigation pattern as the Portfolio
// section's lightbox (parallax-floating.tsx) for consistent behavior.
const slideVariants: Variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
};

const SWIPE_THRESHOLD = 50;

export function ExpandableGallery() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [[activeIndex, direction], setActiveIndex] = useState<
    [number | null, number]
  >([null, 0]);
  const touchStartX = useRef<number | null>(null);

  const paginate = useCallback((dir: number) => {
    setActiveIndex(([current]) => {
      if (current === null) return [current, dir];
      return [(current + dir + PHOTOS.length) % PHOTOS.length, dir];
    });
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (deltaX > SWIPE_THRESHOLD) paginate(-1);
    else if (deltaX < -SWIPE_THRESHOLD) paginate(1);
  };
  // Below `sm` (640px) the teaser cards are 256px (h-64/w-64, see the card
  // className below) — at that size the un-scaled fan offsets (spread ~165px
  // between the leftmost and rightmost card) push the outer two cards mostly
  // outside the ~343px available width (viewport minus the wrapper's px-4),
  // clipping them against the container's overflow-hidden. Scaling the
  // horizontal offsets down at narrow widths keeps the same fanned look
  // without that clipping. Defaults to the narrow-safe scale (matches the
  // GLOW_X_MIN pattern in custom-3d-printing.tsx) so there's no layout jump
  // once the media query listener confirms the actual width on mount.
  const [fanScale, setFanScale] = useState(0.6);
  const layoutGroupId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setFanScale(mq.matches ? 1 : 0.6);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useOutsideClick(containerRef, () => {
    // Skip while the lightbox is open: it's portaled to document.body (see
    // below), so it isn't a DOM descendant of containerRef and every click
    // inside it reads as "outside" — without this guard, opening a photo
    // would also collapse the grid behind it.
    if (isExpanded && activeIndex === null) {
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

  // Matches the Portfolio lightbox (parallax-floating.tsx): Escape closes
  // it, and the body scroll locks while it's open.
  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex([null, 0]);
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, paginate]);

  // Portaled to document.body for the same reason as header-1.tsx's
  // MobileMenu: containerRef animates with Framer's `layout` prop, which
  // applies a CSS `transform` during the expand/collapse transition, and a
  // `transform` on an ancestor creates a new containing block for
  // `position: fixed` descendants — the lightbox would resolve `fixed`
  // against the animating grid instead of the viewport. Mounted (not
  // `activeId`) gates the portal, matching the same component: the exiting
  // instance needs to stay in the tree for AnimatePresence's exit
  // transition, so only the AnimatePresence child's `activeId &&` should
  // control show/hide.
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const activePhoto = activeIndex !== null ? PHOTOS[activeIndex] : null;

  return (
    <div
      ref={wrapperRef}
      // scroll-mt-24 (96px) exceeds the sticky header's measured 72.8px
      // height (h-18, see header-1.tsx) so the initial reveal scroll lands
      // just below it. This is a nice-to-have for the reveal animation only
      // — it is NOT what prevents the overlap; see the back-button row below
      // for the actual guarantee, which doesn't depend on the scroll
      // animation landing anywhere in particular.
      className="relative flex w-full scroll-mt-24 flex-col items-center justify-start px-4 md:px-8"
    >
      <LayoutGroup id={layoutGroupId}>
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
          <div
            className={cn(
              "mb-2 flex h-12 w-full items-center justify-between bg-neutral-900 px-4",
              // `sticky` (not just scroll-margin) pins this row a fixed
              // 96px below the viewport top — 23px of clearance past the
              // sticky header's real 72.8px height — for as long as it's
              // in view. Unlike relying on the scrollIntoView animation to
              // land in the right place, this is enforced by the browser's
              // layout engine on every scroll frame, so it can't be thrown
              // off by animation timing. z-40 keeps it a layer below the
              // header's z-50 so the header always wins if they ever touch.
              isExpanded && "sticky top-24 z-40"
            )}
          >
            <AnimatePresence>
              {isExpanded && (
                <motion.button
                  key="back-button"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  onClick={() => setIsExpanded(false)}
                  className="group flex items-center gap-2 text-neutral-400 transition-all hover:text-neutral-50"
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
              // overflow-hidden moved here (off the wrapper div above, kept
              // unconditional so it still clips mid-transition too) since an
              // overflow-hidden ancestor silently breaks `position: sticky`
              // on the back-button row — that's the fix for the recurring
              // navbar-overlap bug. It still clips the same rotated/offset
              // teaser cards it always did, since they're descendants of
              // this element either way.
              "relative w-full overflow-hidden",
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
                  : "mb-5 flex h-[320px] w-full items-center justify-center sm:mb-6 sm:h-[380px] md:mb-8 md:h-[480px]"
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
                      x: !isExpanded ? (photo.x || 0) * fanScale : 0,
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
                        : "absolute h-64 w-64 sm:h-72 sm:w-72"
                    )}
                    onClick={() =>
                      isExpanded ? setActiveIndex([index, 0]) : setIsExpanded(true)
                    }
                  >
                    <motion.div
                      layoutId={`image-inner-${photo.id}`}
                      layout="position"
                      animate={
                        !isExpanded
                          ? { scale: isHovered ? 1.06 : 1, y: isHovered ? -10 : 0 }
                          : { scale: 1 }
                      }
                      transition={hoverTransition}
                      // box-shadow can't be GPU-composited like transform, so
                      // it's kept out of the spring `animate` above (which
                      // was repainting it every frame during the open/close
                      // transition) and left to a plain CSS transition that
                      // only fires on hover, not on every layout tick.
                      style={{
                        boxShadow: !isExpanded
                          ? isHovered
                            ? "0 28px 54px -14px rgba(0,0,0,0.6)"
                            : "0 20px 50px -14px rgba(0,0,0,0.35)"
                          : undefined,
                      }}
                      className={cn(
                        "pointer-events-none relative h-full w-full overflow-hidden bg-neutral-800 transition-shadow duration-300",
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

      {mounted &&
        createPortal(
          <AnimatePresence>
            {activePhoto && (
              <motion.div
                key="gallery-lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveIndex([null, 0])}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="group relative flex max-h-[90vh] max-w-3xl flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex([null, 0])}
                    aria-label="Close"
                    className="absolute -top-4 right-0 z-10 flex h-9 w-9 -translate-y-full items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-primary hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => paginate(-1)}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-300 opacity-100 transition-opacity hover:border-primary hover:text-primary sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => paginate(1)}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900/80 text-neutral-300 opacity-100 transition-opacity hover:border-primary hover:text-primary sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  <div
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                    className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-800/80"
                  >
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                      <motion.div
                        key={activeIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
                      >
                        <Image
                          src={activePhoto.src}
                          alt={activePhoto.caption}
                          width={activePhoto.width}
                          height={activePhoto.height}
                          sizes="90vw"
                          className="max-h-[75vh] w-auto object-contain"
                          priority
                        />
                        <div className="flex flex-col gap-1 p-4">
                          <span className="text-lg font-semibold text-neutral-50">
                            {activePhoto.caption}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

export default ExpandableGallery;
