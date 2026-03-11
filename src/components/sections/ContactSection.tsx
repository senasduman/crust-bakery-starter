export function ContactSection() {
  return (
    <section className="px-4 pb-20 pt-4 md:pb-24">
      <div className="mx-auto grid max-w-[var(--max-content)] gap-8 rounded-3xl border border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--text-secondary)]">
            Contact
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl">Visit Or Reach Out</h2>

          <div className="mt-8 space-y-6 text-sm sm:text-base">
            <div>
              <p className="font-semibold text-[color:var(--text-primary)]">
                Address
              </p>
              <p>Storgata 24, 2686 Lom, Norway</p>
            </div>
            <div>
              <p className="font-semibold text-[color:var(--text-primary)]">
                Phone
              </p>
              <p>
                <a href="tel:+4712345678">+47 12 34 56 78</a>
              </p>
            </div>
            <div>
              <p className="font-semibold text-[color:var(--text-primary)]">
                Email
              </p>
              <p>
                <a href="mailto:hello@yourrestaurant.com">
                  hello@yourrestaurant.com
                </a>
              </p>
            </div>
          </div>
        </div>

        <form className="space-y-4" action="#" method="post">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-[color:var(--text-primary)]">
                Name
              </span>
              <input
                name="name"
                type="text"
                required
                className="w-full rounded-xl border border-[color:var(--ring-soft)] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[color:var(--accent-clay)]"
              />
            </label>

            <label className="block text-sm">
              <span className="mb-1 block font-medium text-[color:var(--text-primary)]">
                Phone
              </span>
              <input
                name="phone"
                type="tel"
                className="w-full rounded-xl border border-[color:var(--ring-soft)] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[color:var(--accent-clay)]"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-[color:var(--text-primary)]">
              Email
            </span>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-xl border border-[color:var(--ring-soft)] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[color:var(--accent-clay)]"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block font-medium text-[color:var(--text-primary)]">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              className="w-full resize-y rounded-xl border border-[color:var(--ring-soft)] bg-[#fffdf8] px-3 py-2 outline-none transition focus:border-[color:var(--accent-clay)]"
            />
          </label>

          <button
            type="submit"
            className="rounded-full border border-[color:var(--accent-clay)] bg-[color:var(--accent-clay)] px-7 py-3 text-sm font-semibold tracking-wide text-[#fff8ef] transition-colors duration-200 hover:bg-[color:color-mix(in_srgb,var(--accent-clay)_82%,black)]"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
