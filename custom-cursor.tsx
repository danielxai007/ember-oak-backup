"use client"

import { useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches
    if (!fine) return
    setEnabled(true)
    document.documentElement.classList.add("eo-custom-cursor-active")

    const dot = dotRef.current
    const ring = ringRef.current
    let rx = window.innerWidth / 2
    let ry = window.innerHeight / 2
    let x = rx
    let y = ry
    let raf = 0

    const onMove = (e: MouseEvent) => {
      x = e.clientX
      y = e.clientY
      if (dot) {
        dot.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`
      }
      const target = e.target as HTMLElement
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], label, .eo-hoverable',
      )
      setHovering(Boolean(interactive))
    }

    const loop = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      if (ring) {
        ring.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener("mousemove", onMove)
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener("mousemove", onMove)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove("eo-custom-cursor-active")
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 rounded-full bg-[var(--eo-gold)]"
        style={{
          opacity: hovering ? 0 : 1,
          transition: "opacity 0.2s ease",
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-10 w-10 rounded-full border border-[var(--eo-gold)]"
        style={{
          opacity: hovering ? 0.9 : 0.35,
          transform: "translate3d(-100px,-100px,0)",
          transition: "opacity 0.25s ease, scale 0.25s ease",
          scale: hovering ? "1" : "0.45",
        }}
      />
    </>
  )
}
