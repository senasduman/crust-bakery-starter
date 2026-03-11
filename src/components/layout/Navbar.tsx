"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = ["Shop", "Story", "Menus", "Careers", "Contact"];

export function Navbar() {
  const [isSolid, setIsSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsSolid(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-3 md:px-4">
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex w-full max-w-[var(--max-content)] items-center justify-between gap-3 rounded-full border px-3 py-2 text-sm transition-all duration-300 md:px-5 ${
          isSolid
            ? "border-[color:var(--ring-soft)] bg-[color:rgb(249_244_234_/_95%)] text-[color:var(--text-primary)] shadow-[0_10px_40px_rgb(47_40_36_/_12%)] backdrop-blur"
            : "border-white/25 bg-transparent text-[#f8f1e6]"
        }`}
      >
        <Link
          href="#"
          className="font-serif text-xl tracking-wide"
          aria-label="Go to homepage"
        >
          [Your Restaurant]
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm tracking-wide transition-opacity duration-200 hover:opacity-70"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex max-w-[38vw] items-center gap-3 overflow-x-auto whitespace-nowrap pr-1 text-xs lg:hidden">
            {navLinks.map((item) => (
              <Link
                key={item}
                href="#"
                className="transition-opacity duration-200 hover:opacity-70"
              >
                {item}
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label="Open cart"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-200 ${
              isSolid
                ? "border-[color:var(--ring-soft)] bg-[color:var(--bg-surface)]"
                : "border-white/35 bg-white/10"
            }`}
          >
            <ShoppingBag size={18} strokeWidth={1.8} />
          </button>
        </div>
      </nav>
    </header>
  );
}
