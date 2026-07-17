"use client";

import * as React from "react";
import dynamic from "next/dynamic";

// Code-split: this pulls in Spline's ~600KB+ runtime chunk, so it must live
// in its own dynamically-imported module rather than the main bundle.
const SplineScene = dynamic(
  () => import("@/components/splite").then((mod) => mod.SplineScene),
  { ssr: false }
);

interface LazySplineSceneProps {
  scene: string;
  className?: string;
  /** How far before entering the viewport to start loading. */
  rootMargin?: string;
}

export function LazySplineScene({
  scene,
  className,
  rootMargin = "400px",
}: LazySplineSceneProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = React.useState(false);

  React.useEffect(() => {
    if (shouldLoad) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad, rootMargin]);

  return (
    <div ref={containerRef} className={className}>
      {shouldLoad && <SplineScene scene={scene} className="h-full w-full" />}
    </div>
  );
}
