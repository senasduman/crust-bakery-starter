const teaserItems = ["Books", "Breakfast Granola", "Merchandise"];

export function ShopTeaser() {
  return (
    <section className="px-4 pb-24 pt-2 md:pb-28">
      <div className="mx-auto max-w-[var(--max-content)]">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--text-secondary)]">
            Shop Teaser
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            Bring A Little Bakery Home
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teaserItems.map((item) => (
            <article
              key={item}
              className="rounded-2xl border border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)] px-6 py-8 text-center"
            >
              <h3 className="text-2xl">{item}</h3>
              <a
                href="#"
                className="mt-4 inline-block text-sm font-medium tracking-wide text-[color:var(--text-secondary)] underline underline-offset-4 transition-opacity duration-200 hover:opacity-70"
              >
                View in shop
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
