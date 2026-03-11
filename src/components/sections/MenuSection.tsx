import Image from "next/image";

const menuCards = [
  {
    title: "Breads",
    description:
      "Slow-fermented loaves with crisp crusts, tender crumb, and deep grain character.",
    image: "/placeholders/breads.svg",
  },
  {
    title: "Sweet Pastries",
    description:
      "Buttery layers, seasonal fillings, and delicate finishes baked each morning.",
    image: "/placeholders/pastries.svg",
  },
];

export function MenuSection() {
  return (
    <section className="px-4 pb-24 pt-4 md:pb-28">
      <div className="mx-auto max-w-[var(--max-content)]">
        <div className="grid gap-8 md:grid-cols-2 md:gap-10">
          {menuCards.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-3xl border border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)] shadow-[0_16px_50px_rgb(47_40_36_/_8%)]"
            >
              <div className="relative h-64 w-full sm:h-72">
                <Image
                  src={card.image}
                  alt={`${card.title} placeholder`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="space-y-4 px-6 py-7 sm:px-8 sm:py-8">
                <h3 className="text-3xl sm:text-4xl">{card.title}</h3>
                <p className="text-sm sm:text-base">{card.description}</p>
                <button
                  type="button"
                  className="rounded-full border border-[color:var(--accent-stone)] px-5 py-2 text-sm font-medium tracking-wide text-[color:var(--text-primary)] transition-colors duration-200 hover:bg-[color:var(--accent-stone)]/20"
                >
                  See Menu
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
