"use client";

import { useEffect, useRef } from "react";

const services = [
  { name: "Мочка уха", price: "1 500 ₽" },
  { name: "Хеликс", price: "2 000 ₽" },
  { name: "Трагус", price: "2 500 ₽" },
  { name: "Септум", price: "2 500 ₽" },
  { name: "Ноздря", price: "2 000 ₽" },
  { name: "Бровь", price: "2 000 ₽" },
  { name: "Губа / Лабрет", price: "2 500 ₽" },
  { name: "Пупок", price: "2 500 ₽" },
];

export default function PiercingPricing() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("animate-fade-up");
            e.target.classList.remove("opacity-0", "translate-y-8");
          }
        }),
      { threshold: 0.05 }
    );
    ref.current?.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-32 px-6 md:px-10 bg-zinc-950/50">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24">
          {/* Left: heading */}
          <div className="md:w-1/3 md:sticky md:top-32 md:self-start" data-animate>
            <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">Прайс</span>
            <h2 className="font-[var(--font-heading)] text-6xl sm:text-7xl font-800 tracking-tighter mt-2 leading-[0.85]">
              Pier<span className="text-accent">cing</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-6 leading-relaxed">
              В стоимость входит украшение из хирургической стали. Титановые и золотые — по запросу.
            </p>
          </div>

          {/* Right: grid */}
          <div className="md:w-2/3 grid grid-cols-2 gap-3">
            {services.map((s, i) => (
              <div
                key={s.name}
                data-animate
                className="opacity-0 translate-y-8 group bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800/50 hover:border-accent/30 transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <h3 className="text-base font-medium text-zinc-400 group-hover:text-white transition-colors duration-300 mb-3">
                  {s.name}
                </h3>
                <p className="font-[var(--font-heading)] text-2xl font-800 text-accent">
                  {s.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
