"use client"

import { motion } from "framer-motion"
import { useState } from "react"

const ease = [0.22, 1, 0.36, 1] as const

const fieldLabel = "mb-2 block text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]"
const fieldInput =
  "w-full bg-transparent py-3 text-[15px] font-light text-[var(--eo-text)] placeholder:text-[var(--eo-muted)]/60 focus:outline-none"

function Field({ children }: { children: React.ReactNode }) {
  return (
    <div className="eo-field relative mb-8 border-b border-[var(--eo-gold-border)]">
      {children}
      <span className="eo-field-underline" />
    </div>
  )
}

export function Reservation() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="reservations" className="relative bg-[var(--eo-bg-secondary)] px-6 py-28 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(70% 50% at 50% 0%, rgba(201,168,76,0.06), transparent 70%)" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease }}
        className="relative mx-auto grid max-w-[1100px] gap-16 md:grid-cols-2 md:gap-20"
      >
        <div className="flex flex-col justify-center">
          <span className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">Join Us</span>
          <h2 className="mb-6 font-serif text-[40px] font-light leading-tight text-[var(--eo-text)] md:text-[52px]">
            Reserve Your Evening
          </h2>
          <p className="max-w-md text-[15px] font-light leading-[1.8] text-[var(--eo-muted)]">
            Tables are released sixty days in advance. For parties larger than six or private events, please contact us
            directly and our team will craft the evening with you.
          </p>
          <a href="tel:+12125550182" className="mt-8 text-base text-[var(--eo-gold)]">
            +1 212 555 0182
          </a>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
        >
          <Field>
            <label htmlFor="name" className={fieldLabel}>
              Full Name
            </label>
            <input id="name" name="name" type="text" required placeholder="Your name" className={fieldInput} />
          </Field>

          <div className="grid gap-x-8 sm:grid-cols-2">
            <Field>
              <label htmlFor="date" className={fieldLabel}>
                Date
              </label>
              <input id="date" name="date" type="date" required className={`${fieldInput} [color-scheme:dark]`} />
            </Field>
            <Field>
              <label htmlFor="time" className={fieldLabel}>
                Time
              </label>
              <input id="time" name="time" type="time" required className={`${fieldInput} [color-scheme:dark]`} />
            </Field>
          </div>

          <Field>
            <label htmlFor="party" className={fieldLabel}>
              Party Size
            </label>
            <select id="party" name="party" required className={`${fieldInput} [color-scheme:dark]`} defaultValue="">
              <option value="" disabled>
                Select party size
              </option>
              {[2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} guests
                </option>
              ))}
            </select>
          </Field>

          <Field>
            <label htmlFor="requests" className={fieldLabel}>
              Special Requests
            </label>
            <textarea
              id="requests"
              name="requests"
              rows={3}
              placeholder="Allergies, occasions, seating preferences"
              className={`${fieldInput} resize-none`}
            />
          </Field>

          <button
            type="submit"
            className="h-14 w-full bg-[var(--eo-gold)] text-[13px] uppercase tracking-[0.2em] text-[var(--eo-bg)] transition-opacity duration-300 hover:opacity-90"
          >
            {submitted ? "Request Received — Thank You" : "Request Reservation"}
          </button>
        </form>
      </motion.div>
    </section>
  )
}
