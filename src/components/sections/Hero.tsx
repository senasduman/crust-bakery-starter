"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=80')",
        }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,16,13,.30)_0%,rgba(20,16,13,.42)_46%,rgba(20,16,13,.58)_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 mx-auto flex w-[min(100%-2rem,900px)] flex-col items-center text-center text-[#f8f1e6]"
      >
        <h1 className="font-serif text-4xl leading-tight text-[#f8f1e6] sm:text-5xl md:text-6xl">
          Velkomen til [Your Restaurant]
        </h1>

        <p className="mt-5 max-w-2xl text-base italic text-[#f2e7d8] sm:text-lg md:text-xl">
          &ldquo;Where warm ovens, patient craft, and Nordic earth meet at the
          table.&rdquo;
        </p>

        <button
          type="button"
          className="mt-9 rounded-full border border-[#e2d0b7] bg-[color:rgb(243_229_205_/_16%)] px-7 py-3 text-sm font-semibold tracking-wide text-[#f8f1e6] backdrop-blur-sm transition-all duration-300 hover:bg-[color:rgb(243_229_205_/_28%)]"
        >
          Read our story
        </button>
      </motion.div>
    </section>
  );
}
