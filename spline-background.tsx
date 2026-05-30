"use client"

import { Suspense, lazy, useEffect, useRef, useState } from "react"

// Lazy-load the Spline runtime so it never blocks first paint / hero text reveal.
const Spline = lazy(() => import("@splinetool/react-spline"))

const SCENE_URL = "https://prod.spline.design/eFsN5YI3ujnRNcNW/scene.splinecode"

export function SplineBackground() {
  const [mounted, setMounted] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Only render on the client to avoid SSR/runtime mismatches (React-safe).
  useEffect(() => {
    setMounted(true)
  }, [])

  // Respect reduced-motion and only load while the hero is actually visible.
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) return

    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        opacity: loaded ? 0.5 : 0,
        transition: "opacity 1.4s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {mounted && inView && (
        <Suspense fallback={null}>
          <Spline
            scene={SCENE_URL}
            onLoad={() => setLoaded(true)}
            // Fill the hero while keeping the scene centered and cropped responsively.
            style={{
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          />
        </Suspense>
      )}
    </div>
  )
}
