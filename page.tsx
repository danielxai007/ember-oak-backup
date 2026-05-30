"use client"

import { motion } from "framer-motion"
import { Grain } from "@/components/ember-oak/grain"
import { CustomCursor } from "@/components/ember-oak/custom-cursor"
import { Navigation } from "@/components/ember-oak/navigation"
import { Hero } from "@/components/ember-oak/hero"
import { Philosophy } from "@/components/ember-oak/philosophy"
import { SignatureDishes } from "@/components/ember-oak/signature-dishes"
import { PrivateDining } from "@/components/ember-oak/private-dining"
import { PressMarquee } from "@/components/ember-oak/press-marquee"
import { Reservation } from "@/components/ember-oak/reservation"
import { Footer } from "@/components/ember-oak/footer"

export default function Page() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen bg-[var(--eo-bg)] text-[var(--eo-text)]"
    >
      <Grain />
      <CustomCursor />
      <Navigation />
      <Hero />
      <Philosophy />
      <SignatureDishes />
      <PrivateDining />
      <PressMarquee />
      <Reservation />
      <Footer />
    </motion.main>
  )
}
