"use client";

import * as React from "react";
import Spline from "@splinetool/react-spline";
import type { Application, SPEObject } from "@splinetool/runtime";
import { framingProgress } from "@/lib/spline-framing";

interface SplineSceneProps {
  scene: string;
  className?: string;
}

// A fixed world-space offset only "reads" correctly at the aspect ratio it
// was tuned for — Spline's camera keeps a fixed vertical FOV and derives the
// horizontal FOV from the canvas's own aspect ratio, so the same offset
// represents a much larger swing of a narrow/mobile frame than a wide one,
// cropping the model out entirely on narrow screens. Scaling the offset by
// the container's actual rendered width keeps the robot centered (safe,
// nothing to crop) on narrow screens and progressively shifted right as
// the canvas widens toward desktop. framingProgress is shared with the glow
// in custom-3d-printing.tsx so both track the same curve.
const MAX_OFFSET_X = 180;

function offsetForWidth(width: number) {
  return framingProgress(width) * MAX_OFFSET_X;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const botRef = React.useRef<SPEObject | null>(null);
  // Offset actually applied to bot.position.x so far, or null before the
  // first application — position is cumulative (also driven by the scene's
  // own animation/state), so every re-application must undo exactly this
  // amount first rather than assume a baseline.
  const appliedOffsetRef = React.useRef<number | null>(null);

  const applyOffsetForWidth = React.useCallback((width: number) => {
    const bot = botRef.current;
    if (!bot || width <= 0) return;
    const next = offsetForWidth(width);
    bot.position.x += next - (appliedOffsetRef.current ?? 0);
    appliedOffsetRef.current = next;
  }, []);

  function handleLoad(app: Application) {
    // Clears the scene's own baked-in background so only the meshes render,
    // letting the page's own background (and our CSS glow behind the canvas)
    // show through instead of a flat rectangle.
    app.setBackgroundColor("transparent");

    botRef.current = app.findObjectByName("Bot") ?? null;
    if (wrapperRef.current) {
      applyOffsetForWidth(wrapperRef.current.clientWidth);
    }
  }

  React.useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) applyOffsetForWidth(width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [applyOffsetForWidth]);

  return (
    <div ref={wrapperRef} className={className}>
      <Spline scene={scene} className="h-full w-full" onLoad={handleLoad} />
    </div>
  );
}
