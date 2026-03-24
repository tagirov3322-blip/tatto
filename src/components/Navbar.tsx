"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#portfolio", label: "Работы" },
  { href: "#artists", label: "Мастера" },
  { href: "#pricing", label: "Услуги" },
  { href: "#training", label: "Обучение" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-xl" : ""
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a href="#hero" className="cursor-pointer group">
          <span className="font-[var(--font-heading)] text-3xl font-800 tracking-tighter">
            <span className="text-accent group-hover:text-white transition-colors duration-300">К</span>
            <span className="group-hover:text-accent transition-colors duration-300">лякса</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm text-zinc-500 hover:text-white transition-colors duration-300 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 bg-accent text-black text-sm font-bold px-6 py-2.5 rounded-full hover:bg-white transition-colors duration-300 cursor-pointer"
        >
          Записаться
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 cursor-pointer"
          aria-label="Меню"
        >
          <div className="w-7 flex flex-col gap-1.5">
            <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-zinc-900 px-6 pb-8 pt-4 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-2xl font-[var(--font-heading)] font-700 text-zinc-400 hover:text-accent transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-block mt-4 bg-accent text-black font-bold px-8 py-3 rounded-full cursor-pointer"
          >
            Записаться
          </a>
        </div>
      )}
    </nav>
  );
}
