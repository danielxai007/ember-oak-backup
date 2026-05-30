"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const ease = [0.22, 1, 0.36, 1] as const

const dishes = [
  {
    name: "Wagyu Tenderloin",
    notes: "A5 grade, bone marrow butter, charred leek ash, aged sherry reduction.",
    price: "$185",
    image: "/dishes/wagyu.png",
  },
  {
    name: "Black Truffle Risotto",
    notes: "Carnaroli rice, 36-month Parmigiano, fresh Périgord truffle.",
    price: "$145",
    image: "/dishes/risotto.png",
  },
  {
    name: "Seared Foie Gras",
    notes: "Pan-seared, Sauternes gelée, toasted brioche, candied kumquat.",
    price: "$125",
    image: "/dishes/foiegras.png",
  },
  {
    name: "Aged Duck Breast",
    notes: "42-day dry-aged, cherry gastrique, roasted endive, duck fat confit potato.",
    price: "$135",
    image: "/dishes/duck.png",
  },
  {
    name: "Valrhona Chocolate",
    notes: "Guanaja 70% molten core, salted caramel, cocoa tuile, vanilla ice cream.",
    price: "$45",
    image: "/dishes/chocolate.png",
  },
]

export function SignatureDishes() {
  return (
    <section id="menu" className="relative bg-[var(--eo-bg)]">
      {dishes.map((dish, i) => {
        const imageLeft = i % 2 === 0
        const ImageBlock = (
          <div className="relative min-h-[380px] w-full overflow-hidden bg-[var(--eo-card)] md:min-h-[600px] md:w-[55%]">
            <Image
              src={dish.image || "/placeholder.svg"}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
            {/* Cinematic overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: imageLeft
                  ? "linear-gradient(to right, rgba(10,7,3,0.45), rgba(10,7,3,0.05) 40%, rgba(10,7,3,0.55))"
                  : "linear-gradient(to left, rgba(10,7,3,0.45), rgba(10,7,3,0.05) 40%, rgba(10,7,3,0.55))",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-overlay"
              style={{ background: "radial-gradient(120% 120% at 50% 30%, rgba(201,168,76,0.10), transparent 60%)" }}
            />
          </div>
        )

        const TextBlock = (
          <div className="flex w-full flex-col justify-center px-8 py-16 md:w-[45%] md:px-16 md:py-20 lg:px-20">
            <span className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[var(--eo-gold)]">Signature Dish</span>
            <h3 className="mb-6 font-serif text-[44px] font-light leading-none text-[var(--eo-text)] md:text-[64px] lg:text-[72px]">
              {dish.name}
            </h3>
            <p className="mb-8 max-w-md text-[15px] font-light leading-[1.9] text-[var(--eo-muted)]">{dish.notes}</p>
            <div className="mb-6 h-px w-10 bg-[var(--eo-gold)]" />
            <span className="text-[13px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">{dish.price}</span>
          </div>
        )

        return (
          <motion.div
            key={dish.name}
            initial={{ opacity: 0, x: imageLeft ? 60 : -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease }}
            className={`flex w-full flex-col ${imageLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
          >
            {ImageBlock}
            {TextBlock}
          </motion.div>
        )
      })}
    </section>
  )
}
