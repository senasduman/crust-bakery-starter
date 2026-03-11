export function PreOrder() {
  return (
    <section className="px-4 py-20 md:py-24">
      <div className="mx-auto max-w-4xl rounded-3xl border border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)] px-6 py-10 text-center shadow-[0_14px_40px_rgb(47_40_36_/_7%)] sm:px-10 sm:py-12">
        <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--text-secondary)]">
          Pre-Order
        </p>

        <h2 className="mt-4 text-4xl sm:text-5xl">
          Plan Ahead For Fresh Bakes
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base">
          Please place larger bread or pastry pre-orders at least 2 days in
          advance so we can prepare each batch with the care it deserves.
        </p>

        <div className="mx-auto mt-8 max-w-xl space-y-2 border-y border-[color:var(--ring-soft)] py-6 text-sm sm:text-base">
          <p>
            Email:{" "}
            <a href="mailto:hello@yourrestaurant.com">
              hello@yourrestaurant.com
            </a>
          </p>
          <p>
            Phone: <a href="tel:+4712345678">+47 12 34 56 78</a>
          </p>
        </div>

        <button
          type="button"
          className="mt-8 rounded-full border border-[color:var(--accent-clay)] bg-[color:var(--accent-clay)] px-8 py-3 text-sm font-semibold tracking-wide text-[#fff8ef] transition-colors duration-200 hover:bg-[color:color-mix(in_srgb,var(--accent-clay)_82%,black)]"
        >
          Order Now
        </button>
      </div>
    </section>
  );
}
