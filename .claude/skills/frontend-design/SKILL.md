\---

name: frontend-design

description: Design system rules for building UI — typography, spacing, color, and component patterns. Use for any landing page, component, or layout work.

\---



\# Frontend Design Rules



\## Typography

Use a modular scale, not arbitrary sizes: 12/14/16/18/24/32/48/64px.

Headings: font-weight 600-700. Body: 400-500. One display font + one body font, max.



\## Spacing

8px base grid. All margins/padding/gaps must be multiples of 8 (or 4 for tight spots).



\## Color

Define tokens, never raw hex in components:

\- primary, primary-hover

\- neutral-50 through neutral-900

\- accent

\- success/warning/error

Max 2 accent colors.

\### SujalMakesStuff palette (active project theme)

Dark, moody base — charcoal/near-black backgrounds, not full-black, not light mode. Single green accent family (a solid brand green plus one brighter tint for text/glow use on dark surfaces counts as one accent family, not two).

\- primary: #00873e — solid fills (buttons, icon chips), large/bold accent text

\- primary-hover: #00a94c — lightens on hover/active (inverse of light-theme convention: hover should feel like it's "lighting up" against a dark surface)

\- primary-soft: rgba(0, 135, 62, 0.16) — translucent chip backgrounds on dark surfaces

\- accent: #22c55e — brighter green tint for small text/glow accents where #00873e alone would fail contrast on near-black

\- neutral-50 #f7f8f8 → neutral-900 #0b0c0e — cool dark-slate ramp. neutral-900 is page background, neutral-800 is card surface, neutral-700 is border-on-dark, neutral-50/100 is primary text, neutral-400 is muted/secondary text

\- success #22c55e / warning #d99a3d / error #e5484d — tuned for legibility on dark surfaces



\## Components

\- Buttons: default, hover, active, disabled, loading states — all defined.

\- Cards: consistent padding (24px), border-radius (12px), shadow scale (sm/md/lg).

\- Forms: label above input, 8px gap, visible focus rings.



\## Avoid

\- Generic centered-hero-with-gradient-blob layouts

\- Purple/blue gradient-on-everything

\- Emoji as icons

\- Uniform card grids with no visual hierarchy

\- Default Tailwind shadow/blur without intention

