"use client";

import { useEffect, useRef } from "react";

const services = [
  { name: "Консультация", desc: "Обсуждение идеи, подбор стиля", price: "Бесплатно" },
  { name: "Мини тату", desc: "До 5 см — надписи, символы", price: "от 3 000 ₽" },
  { name: "Средняя тату", desc: "5–15 см — детализированные работы", price: "от 7 000 ₽", featured: true },
  { name: "Большая тату", desc: "Рукав, спина, масштабные проекты", price: "от 15 000 ₽" },
  { name: "Перекрытие", desc: "Cover-up старых татуировок", price: "от 8 000 ₽" },
  { name: "Коррекция", desc: "Обновление существующих тату", price: "от 2 000 ₽" },
];

export default function TattooPricing() {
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
    <section ref={ref} id="pricing" className="py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20" data-animate>
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">Прайс</span>
          <h2 className="font-[var(--font-heading)] text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tighter mt-2 leading-[0.85]">
            Tat<span className="text-accent">too</span>
          </h2>
        </div>

        {/* List-style pricing — clean rows */}
        <div className="space-y-0">
          {services.map((s, i) => (
            <div
              key={s.name}
              data-animate
              className={`opacity-0 translate-y-8 group flex flex-col sm:flex-row sm:items-center justify-between py-6 sm:py-8 border-b border-zinc-900 hover:border-accent/30 transition-all duration-300 cursor-pointer ${
                i === 0 ? "border-t" : ""
              }`}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1">
                <span className="font-[var(--font-heading)] text-sm font-700 text-zinc-700 w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-[var(--font-heading)] text-xl sm:text-2xl font-700 group-hover:text-accent transition-colors duration-300 flex items-center gap-3">
                    {s.name}
                    {s.featured && (
                      <span className="text-[10px] bg-accent text-black font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                        Хит
                      </span>
                    )}
                  </h3>
                  <p className="text-zinc-600 text-sm mt-1">{s.desc}</p>
                </div>
              </div>
              <div className="mt-3 sm:mt-0 pl-10 sm:pl-0">
                <span className="font-[var(--font-heading)] text-2xl sm:text-3xl font-800 text-accent">
                  {s.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-zinc-700 text-sm mt-8">
          * Точная стоимость определяется на консультации
        </p>
      </div>
    </section>
  );
}
