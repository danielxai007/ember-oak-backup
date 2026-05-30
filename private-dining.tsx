"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const ease = [0.22, 1, 0.36, 1] as const

export function PrivateDining() {
  return (
    <section
      id="private-dining"
      className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[var(--eo-bg-secondary)] px-6 py-28"
    >
      <Image
        src="/private-room.png"
        alt="The private dining room at Ember & Oak, set with candlelight"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0" style={{ backgroundColor: "rgba(10,7,3,0.75)" }} />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(80% 80% at 50% 50%, rgba(201,168,76,0.08), transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease }}
        className="relative z-10 flex max-w-2xl flex-col items-center text-center"
      >
        <span className="mb-6 text-[11px] uppercase tracking-[0.3em] text-[var(--eo-gold)]">Exclusively Yours</span>
        <h2 className="mb-6 font-serif text-[44px] font-light leading-tight text-[var(--eo-text)] md:text-[64px]">
          The Private Room
        </h2>
        <p className="mb-12 max-w-[520px] text-base font-light leading-[1.9] text-[var(--eo-muted)]">
          An intimate space for eight to twenty guests. Bespoke menus, curated wine pairings, and complete privacy.
        </p>
        <a
          href="#reservations"
          className="border border-[var(--eo-gold-border)] bg-transparent px-12 py-4 text-sm uppercase tracking-[0.2em] text-[var(--eo-gold)] transition-colors duration-300 hover:bg-[var(--eo-gold)] hover:text-[var(--eo-bg)]"
        >
          Enquire Now
        </a>
      </motion.div>
    </section>
  )
}
