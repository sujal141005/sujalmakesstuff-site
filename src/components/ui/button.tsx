"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "default" | "sm" | "lg" | "icon";
type ButtonTheme = "dark" | "light";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonTheme, Record<ButtonVariant, string>> = {
  dark: {
    primary: "bg-primary text-white focus-visible:ring-offset-neutral-900",
    outline:
      "border border-neutral-700 bg-transparent text-neutral-50 hover:border-primary hover:text-primary focus-visible:ring-offset-neutral-900",
    ghost: "bg-transparent text-neutral-300 hover:bg-neutral-800 hover:text-neutral-50 focus-visible:ring-offset-neutral-900",
  },
  light: {
    primary: "bg-primary text-white focus-visible:ring-offset-warm-50",
    outline:
      "border border-warm-300 bg-transparent text-warm-900 hover:border-primary hover:text-primary focus-visible:ring-offset-warm-50",
    ghost: "bg-transparent text-warm-600 hover:bg-warm-200 hover:text-warm-900 focus-visible:ring-offset-warm-50",
  },
};

const sizes: Record<ButtonSize, string> = {
  default: "h-12 px-6 text-sm",
  sm: "h-10 px-4 text-sm",
  lg: "h-14 px-8 text-base",
  icon: "h-10 w-10",
};

const HOVER_SHADOW: Record<ButtonTheme, string> = {
  dark: "0 12px 28px -8px rgba(0,0,0,0.55)",
  light: "0 12px 28px -10px rgba(36,31,22,0.28)",
};

export function buttonVariants({
  variant = "primary",
  theme = "dark",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[theme][variant], sizes[size], className);
}

const hoverAnimation = (theme: ButtonTheme) => ({
  scale: 1.04,
  y: -2,
  boxShadow: HOVER_SHADOW[theme],
});
const tapAnimation = { scale: 0.97, y: 0 };
const springTransition = { type: "spring" as const, stiffness: 400, damping: 24 };

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  size?: ButtonSize;
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, theme = "dark", size, ...props }, ref) => (
    <motion.button
      ref={ref}
      whileHover={hoverAnimation(theme)}
      whileTap={tapAnimation}
      transition={springTransition}
      className={buttonVariants({ variant, theme, size, className })}
      {...props}
    />
  )
);
Button.displayName = "Button";

export interface ButtonLinkProps extends Omit<HTMLMotionProps<"a">, "href"> {
  href: string;
  variant?: ButtonVariant;
  theme?: ButtonTheme;
  size?: ButtonSize;
}

export const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant, theme = "dark", size, href, ...props }, ref) => (
    <motion.a
      ref={ref}
      href={href}
      whileHover={hoverAnimation(theme)}
      whileTap={tapAnimation}
      transition={springTransition}
      className={buttonVariants({ variant, theme, size, className })}
      {...props}
    />
  )
);
ButtonLink.displayName = "ButtonLink";
