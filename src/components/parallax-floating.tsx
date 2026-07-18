"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface PortfolioItem {
  src: string;
  alt: string;
  title: string;
  category: string;
  // Post-EXIF-rotation dimensions (all source photos were shot in portrait
  // and carry an EXIF orientation tag) — used so next/image reports the
  // true aspect ratio instead of the raw sensor readout.
  width: number;
  height: number;
}

const items: PortfolioItem[] = [
  {
    src: "/media/IMG_6209.JPG",
    alt: "Solo portrait of a woman in a black jacket",
    title: "Studio-Style Portrait",
    category: "Portraits",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_1626.JPG",
    alt: "Close-up portrait of a fluffy cat",
    title: "Cat Portrait",
    category: "Pets",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_3122.JPG",
    alt: "Woman singing into a microphone under a floral arch",
    title: "Live Performance",
    category: "Events",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_4446.JPG",
    alt: "Woman posed with a purple Dodge Challenger",
    title: "Street & Car Portrait",
    category: "Portraits",
    width: 4000,
    height: 6000,
  },
  {
    src: "/media/IMG_4661.JPG",
    alt: "White rose bouquet on a gold stand",
    title: "Floral Detail",
    category: "Events",
    width: 4000,
    height: 6000,
  },
  {
    src: "/media/IMG_5317.JPG",
    alt: "Black and white border collie puppy",
    title: "Puppy Portrait",
    category: "Pets",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_6027.JPG",
    alt: "Couple embracing closely under cherry blossoms",
    title: "Cherry Blossom Session",
    category: "Portraits",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_3428.JPG",
    alt: "Close-up of a birthday cake with a glowing neon sign",
    title: "Birthday Celebration",
    category: "Events",
    width: 4000,
    height: 5328,
  },
  {
    src: "/media/IMG_4422.JPG",
    alt: "Row of gold catering chafing dish covers by a window",
    title: "Catering Setup",
    category: "Events",
    width: 4000,
    height: 5328,
  },
];

function ParallaxCard({
  item,
  index,
  onOpen,
}: {
  item: PortfolioItem;
  index: number;
  onOpen: () => void;
}) {
  // No scroll-linked drift here (there used to be a per-card `y` parallax
  // via useTransform): each card's scroll progress is based on its own
  // position, so adjacent cards in the same CSS-column desync in phase as
  // the page scrolls. `transform` doesn't affect layout flow, so with only
  // a 16px `mb-4` gap between siblings, two cards drifting toward each
  // other (one down, one up, up to 80px combined) overlapped — visible as a
  // sliver of the card above peeking out from behind the one below it.
  // Removing the drift entirely is the only fix that's actually safe for a
  // CSS multi-column layout, since column membership isn't controllable
  // from JS and any nonzero simultaneous opposite-direction drift between
  // neighbors can exceed the gap at some point in the scroll.
  return (
    <motion.div className="mb-4 break-inside-avoid">
      <motion.button
        type="button"
        onClick={onOpen}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: (index % 6) * 0.06 }}
        whileHover={{
          y: -8,
          scale: 1.02,
          boxShadow: "0 22px 44px -14px rgba(36,31,22,0.35)",
          transition: { duration: 0.25, ease: "easeOut" },
        }}
        whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
        className="group relative block w-full overflow-hidden rounded-xl border border-warm-200 bg-warm-100 text-left"
      >
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 33vw, 50vw"
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-warm-900/90 via-warm-900/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">
            {item.category}
          </span>
          <span className="text-sm font-semibold text-warm-50">{item.title}</span>
        </div>
      </motion.button>
    </motion.div>
  );
}

// x offset is intentionally small (not a full viewport width) — the modal
// box is only as wide as the current photo (w-auto object-contain), so a
// large offset would overshoot past the surrounding backdrop before the
// overflow-hidden wrapper clips it, reading as a jump instead of a slide.
const slideVariants: Variants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
};

// Swipe past the last/first photo loops to the other end, matching the
// custom-3d-printing gallery's lightbox for consistent behavior.
const SWIPE_THRESHOLD = 50;

export function PortfolioGallery() {
  const [[active, direction], setActive] = React.useState<
    [number | null, number]
  >([null, 0]);
  const touchStartX = React.useRef<number | null>(null);

  const paginate = React.useCallback((dir: number) => {
    setActive(([current]) => {
      if (current === null) return [current, dir];
      return [(current + dir + items.length) % items.length, dir];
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

  React.useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive([null, 0]);
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, paginate]);

  return (
    <>
      <div className="columns-2 gap-4 sm:columns-3">
        {items.map((item, index) => (
          <ParallaxCard
            key={item.src}
            item={item}
            index={index}
            onOpen={() => setActive([index, 0])}
          />
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive([null, 0])}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] as const }}
              onClick={(e) => e.stopPropagation()}
              className="group relative flex max-h-[90vh] max-w-3xl flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setActive([null, 0])}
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
                  {(() => {
                    const item = items[active];
                    return (
                      <motion.div
                        key={active}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] as const }}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          sizes="90vw"
                          className="max-h-[75vh] w-auto object-contain"
                          priority
                        />
                        <div className="flex flex-col gap-1 p-4">
                          <span className="text-xs font-medium uppercase tracking-wider text-primary">
                            {item.category}
                          </span>
                          <span className="text-lg font-semibold text-neutral-50">
                            {item.title}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
