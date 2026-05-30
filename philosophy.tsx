"use client"

import { motion } from "framer-motion"
import { Flame, Wheat, Hourglass } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const pillars = [
  {
    icon: Flame,
    title: "The Fire",
    body: "Wood-fired at 900°F, every dish carries the irreplaceable mark of live flame.",
  },
  {
    icon: Wheat,
    title: "The Craft",
    body: "Seasonal ingredients sourced from 12 farm partners within 150 miles of our kitchen.",
  },
  {
    icon: Hourglass,
    title: "The Ritual",
    body: "Every reservation is an occasion. Every detail, considered.",
  },
]

export function Philosophy() {
  return (
    <section id="about" className="relative bg-[var(--eo-bg-secondary)] px-6 py-28 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-[1100px]"
        style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.25), transparent)" }}
      />
      <div className="mx-auto grid max-w-[1100px] gap-16 md:grid-cols-3 md:gap-12">
        {pillars.map((pillar, i) => {
          const Icon = pillar.icon
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.15, ease }}
              className="border-t border-[var(--eo-gold-border)] pt-10 text-center"
            >
              <Icon className="mx-auto mb-6 h-8 w-8 text-[var(--eo-gold)]" strokeWidth={1} />
              <h3 className="mb-5 font-serif text-[28px] font-light text-[var(--eo-text)]">{pillar.title}</h3>
              <p className="mx-auto max-w-xs text-sm font-light leading-[1.8] text-[var(--eo-muted)]">
                {pillar.body}
              </p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
