"use client"

const press = [
  { name: "The New York Times", quote: "A singular experience in American fine dining." },
  { name: "Eater New York", quote: "The most anticipated table of the decade." },
  { name: "Michelin Guide", quote: "Extraordinary. A kitchen at its peak." },
  { name: "Forbes Travel", quote: "Ember & Oak redefines what a restaurant can be." },
  { name: "Vogue", quote: "Dinner here is theatre." },
  { name: "Bon Appétit", quote: "The fire is real. So is everything else." },
]

export function PressMarquee() {
  const items = [...press, ...press]
  return (
    <section className="relative overflow-hidden bg-[var(--eo-bg)] py-20">
      <p className="mb-12 text-center text-[11px] uppercase tracking-[0.3em] text-[var(--eo-gold)]">As Seen In</p>

      <div className="relative">
        {/* edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 md:w-40"
          style={{ background: "linear-gradient(to right, var(--eo-bg), transparent)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 md:w-40"
          style={{ background: "linear-gradient(to left, var(--eo-bg), transparent)" }}
        />

        <div className="flex w-max eo-marquee-track">
          {items.map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="flex flex-col items-center justify-center gap-3 border-r border-[var(--eo-gold-border)] px-12 md:px-16"
            >
              <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">{item.name}</span>
              <span className="whitespace-nowrap font-serif text-xl italic text-[var(--eo-text)]">
                &ldquo;{item.quote}&rdquo;
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
