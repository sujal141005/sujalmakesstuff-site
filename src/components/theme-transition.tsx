// A plain CSS gradient, not scroll-linked JS. The previous version drove its
// colors off useTransform/useSpring scroll progress, which could visibly lag
// or overshoot the actual scroll position ("scrolls oddly"). A static
// gradient can't drift out of sync with the scrollbar since there's nothing
// computing per-frame — the color at any point is just baked into the
// element, revealed at whatever pace the user happens to scroll.
//
// Stops are chosen to hand off exactly with the tapers on either side: 0%
// matches the 3D Printing section's own bottom taper end color, 100% matches
// the Portfolio section's own top taper start color (see custom-3d-printing
// .tsx and portfolio.tsx). The warm-brown/tan midpoints route the ramp
// through the site's existing warm palette instead of crossing through a
// muddy grey, which a naive two-stop dark-to-cream lerp would produce.
export function ThemeTransition() {
  return (
    <div
      aria-hidden="true"
      className="h-[35vh] min-h-[220px] w-full sm:h-[55vh] sm:min-h-[360px] md:h-[80vh] md:min-h-[520px]"
      style={{
        background:
          "linear-gradient(in oklab, #181310 0%, #120d0a 18%, #4a4235 50%, #ad9a78 75%, #d8c7a3 90%, #f0e2c4 100%)",
      }}
    />
  );
}
