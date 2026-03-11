import Image from "next/image";

export function InstagramGrid() {
  const items = Array.from({ length: 6 }, (_, i) => i + 1);

  return (
    <section className="px-4 pb-16 pt-8 md:pb-20 md:pt-10">
      <div className="mx-auto max-w-[var(--max-content)]">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
            <div
              key={item}
              className="aspect-square overflow-hidden rounded-2xl border border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)]"
            >
              <Image
                src={`/placeholders/ig-${item}.svg`}
                alt={`Instagram placeholder ${item}`}
                width={640}
                height={640}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-full border border-[color:var(--accent-olive)] px-7 py-3 text-sm font-medium tracking-wide text-[color:var(--text-primary)] transition-colors duration-200 hover:bg-[color:var(--accent-olive)]/20"
          >
            Follow us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
