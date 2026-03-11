export function OpeningHours() {
  return (
    <section className="px-4 py-20 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--text-secondary)]">
          Opening Hours
        </p>
        <h2 className="mt-4 text-4xl md:text-5xl">Fresh From Dawn To Dusk</h2>

        <div className="mt-10 space-y-4 border-y border-[color:var(--ring-soft)] py-8">
          <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
            <span className="font-medium tracking-wide text-[color:var(--text-primary)]">
              Monday - Friday
            </span>
            <span className="text-[color:var(--text-secondary)]">
              07:00 - 19:00
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
            <span className="font-medium tracking-wide text-[color:var(--text-primary)]">
              Saturday
            </span>
            <span className="text-[color:var(--text-secondary)]">
              08:00 - 18:00
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm sm:text-base">
            <span className="font-medium tracking-wide text-[color:var(--text-primary)]">
              Sunday
            </span>
            <span className="text-[color:var(--text-secondary)]">
              09:00 - 16:00
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
