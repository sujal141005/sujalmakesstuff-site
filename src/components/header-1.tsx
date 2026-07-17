"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const links = [
  { label: "Real Estate Media", href: "#real-estate" },
  { label: "Portraits, Pets & Events", href: "#portraits" },
  { label: "3D Printing", href: "#printing" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

function useScroll(threshold = 10) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function Header() {
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(10);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-neutral-800 bg-neutral-900/90 backdrop-blur-lg"
          : "border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-4 md:px-6">
        {/* Logo is solid black — needs a light chip to stay legible against
            this dark nav, since it has no light variant of its own. Frosted
            (translucent + blurred) rather than solid white so the contrast
            isn't so stark, and it matches the glass-morphism treatment
            already used elsewhere (scrolled header, mobile menu). */}
        <a
          href="#top"
          className="flex items-center gap-2 rounded-full bg-neutral-100/70 py-1.5 pl-2 pr-3.5 shadow-sm backdrop-blur-sm"
        >
          <Logo className="h-9 w-auto" priority />
          <span className="text-lg font-semibold tracking-tight text-neutral-900">
            SujalMakesStuff
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-neutral-50"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <ButtonLink href="#contact" size="sm">
            Get a Quote
          </ButtonLink>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuIcon open={open} />
        </button>
      </nav>

      <MobileMenu open={open} onNavigate={() => setOpen(false)} />
    </header>
  );
}

function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  // Portaled to document.body rather than rendered inline: this element is
  // `fixed`, and it was nested inside <header>. Once the page scrolls past
  // the threshold, the header gains `backdrop-blur-lg` — and backdrop-filter
  // on an ancestor creates a new containing block for fixed descendants
  // (same rule as `transform`), so `inset-x-0 top-18 bottom-0` was resolving
  // against the header's own ~73px box instead of the viewport, collapsing
  // the menu to a ~49px sliver with page content showing through the rest.
  // Portaling to body removes it from that subtree entirely.
  //
  // Mounted (not `open`) gates the portal now: AnimatePresence needs the
  // exiting instance to stay in the tree for its exit transition, so the
  // portal target must exist unconditionally once on the client — only the
  // `open &&` inside AnimatePresence should control show/hide.
  // useSyncExternalStore (not useEffect+setState) is the React-recommended
  // way to detect "is this the client": the subscribe callback never fires
  // (client-mount status doesn't change after mount), so this synchronizes
  // with an external condition rather than triggering a render from inside
  // an effect body.
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
          // Sized to content (no bottom-0) and capped at 70% of the viewport
          // as a safety net — this is a dropdown panel now, not a full-
          // screen overlay, so the rest of the page stays visible and
          // interactive underneath it.
          className="fixed inset-x-0 top-18 z-40 flex max-h-[70vh] flex-col gap-6 overflow-y-auto rounded-b-3xl border-t border-neutral-800 bg-neutral-900 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl lg:hidden"
        >
          <div className="grid gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={onNavigate}
                className="rounded-lg px-4 py-3 text-base font-medium text-neutral-100 hover:bg-neutral-800"
              >
                {link.label}
              </a>
            ))}
          </div>
          <ButtonLink href="#contact" size="lg" onClick={onNavigate} className="w-full">
            Get a Quote
          </ButtonLink>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      {open ? (
        <>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </>
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}
