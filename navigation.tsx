"use client"

import { useEffect, useState } from "react"

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Reservations", href: "#reservations" },
  { label: "Private Dining", href: "#private-dining" },
  { label: "About", href: "#about" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-[400ms] ease-out"
      style={{
        backgroundColor: scrolled ? "rgba(10,7,3,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid transparent",
      }}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="font-serif text-xl tracking-[0.3em] text-[var(--eo-gold)]"
          aria-label="Ember & Oak home"
        >
          E & O
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-[12px] uppercase tracking-[0.2em] text-[var(--eo-muted)] transition-colors duration-300 hover:text-[var(--eo-gold)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reservations"
          className="border border-[var(--eo-gold-border)] bg-transparent px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)] transition-colors duration-300 hover:bg-[var(--eo-gold)] hover:text-[var(--eo-bg)] md:px-6"
        >
          Reserve a Table
        </a>
      </nav>
    </header>
  )
}
