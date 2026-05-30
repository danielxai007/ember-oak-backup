export function Footer() {
  return (
    <footer className="bg-[#060402] px-6 py-20">
      <div className="mx-auto max-w-[1100px]">
        <div
          aria-hidden="true"
          className="mb-14 h-px w-full"
          style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.25), transparent)" }}
        />

        <p className="mb-16 text-center font-serif text-2xl tracking-[0.3em] text-[var(--eo-gold)]">EMBER &amp; OAK</p>

        <div className="grid gap-12 text-center md:grid-cols-3 md:text-left">
          <div>
            <h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">Hours</h4>
            <ul className="space-y-2 text-[13px] font-light text-[var(--eo-muted)]">
              <li>Mon–Thu · 6pm – 11pm</li>
              <li>Fri–Sat · 5:30pm – 12am</li>
              <li>Sun · 5pm – 10pm</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">Visit</h4>
            <p className="text-[13px] font-light leading-[1.8] text-[var(--eo-muted)]">
              47 West 13th Street
              <br />
              New York, NY 10011
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[var(--eo-gold)]">Follow</h4>
            <p className="mb-2 text-[13px] font-light text-[var(--eo-muted)]">@emberandoaknyc</p>
            <ul className="flex justify-center gap-4 text-[13px] font-light text-[var(--eo-muted)] md:justify-start">
              <li>
                <a href="#" className="transition-colors hover:text-[var(--eo-gold)]">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-[var(--eo-gold)]">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-[var(--eo-gold)]">
                  OpenTable
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="my-12 h-px w-full"
          style={{ background: "rgba(201,168,76,0.12)" }}
        />

        <p className="text-center text-[12px] font-light tracking-[0.1em] text-[var(--eo-muted)]">
          {`© ${new Date().getFullYear()} `}Ember &amp; Oak. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
