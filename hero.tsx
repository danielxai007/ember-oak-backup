"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = glowRef.current
    if (!el) return
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100
      const y = (e.clientY / window.innerHeight) * 100
      el.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(201,168,76,0.10), transparent 60%)`
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden bg-[var(--eo-bg)] px-6"
    >
      {/* Spline 3D embed container */}
      <div
        id="spline-container"
        style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.5, pointerEvents: "none" }}
      />

      {/* Mouse-reactive ambient glow */}
      <div ref={glowRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]" />

      {/* Dark gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1]"
        style={{
          background: "linear-gradient(to bottom, rgba(10,7,3,0.2), rgba(10,7,3,0.9))",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
          className="mb-6 text-[11px] uppercase tracking-[0.25em] text-[var(--eo-gold)]"
        >
          Est. 2019 · West Village, New York City
        </motion.p>

        <h1
          className="font-serif font-light text-[var(--eo-text)]"
          style={{ lineHeight: 0.95, letterSpacing: "0.02em", fontSize: "clamp(60px, 10vw, 130px)" }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.5, ease }}
          >
            Where Fire
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.7, ease }}
          >
            Meets Flavor
          </motion.span>
        </h1>

        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 80, opacity: 1 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="mx-auto mb-8 mt-8 h-px bg-[var(--eo-gold)]"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease }}
          className="mb-12 text-base font-light text-[var(--eo-muted)]"
        >
          Chef&apos;s tasting menu · Private dining · New York City
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease }}
          className="flex flex-col items-center gap-5 sm:flex-row sm:gap-6"
        >
          <a
            href="#reservations"
            className="border border-[var(--eo-gold-border)] bg-transparent px-10 py-4 text-sm uppercase tracking-[0.2em] text-[var(--eo-gold)] transition-colors duration-300 hover:bg-[var(--eo-gold)] hover:text-[var(--eo-bg)]"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="px-10 py-4 text-sm uppercase tracking-[0.2em] text-[var(--eo-muted)] transition-colors duration-300 hover:text-[var(--eo-text)]"
          >
            View Menu →
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8, ease }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <div className="relative h-10 w-px bg-[var(--eo-gold-border)]">
          <span className="eo-scroll-dot absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--eo-gold)]" />
        </div>
      </motion.div>
    </section>
  )
}
