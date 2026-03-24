"use client";

import { useEffect, useRef } from "react";

const courses = [
  {
    title: "Базовый курс",
    duration: "2 месяца",
    desc: "Основы тату-искусства: оборудование, гигиена, постановка руки, практика на искусственной коже.",
    includes: ["Теория и практика", "Оборудование в подарок", "Сертификат"],
    price: "от 35 000 ₽",
  },
  {
    title: "Продвинутый курс",
    duration: "3 месяца",
    desc: "Углублённое изучение стилей. Работа с реальными клиентами под наблюдением мастера.",
    includes: ["Практика на моделях", "Портфолио 10+ работ", "Трудоустройство"],
    price: "от 65 000 ₽",
    featured: true,
  },
  {
    title: "Мастер-класс",
    duration: "1 день",
    desc: "Интенсив по конкретному стилю. Для действующих мастеров.",
    includes: ["6 часов практики", "Разбор ваших работ", "Материалы включены"],
    price: "от 8 000 ₽",
  },
];

export default function Training() {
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
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll("[data-animate]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="training" className="py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20" data-animate>
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">Обучение</span>
          <h2 className="font-[var(--font-heading)] text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tighter mt-2 leading-[0.85]">
            Aca<span className="text-accent">demy</span>
          </h2>
          <p className="text-zinc-500 text-lg mt-6 max-w-xl">
            Научим тату-мастерству с нуля или поможем выйти на новый уровень
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((c, i) => (
            <div
              key={c.title}
              data-animate
              className={`opacity-0 translate-y-8 group relative rounded-3xl p-8 flex flex-col transition-all duration-300 cursor-pointer ${
                c.featured
                  ? "bg-accent/5 border-2 border-accent/20 hover:border-accent/60"
                  : "bg-zinc-950 border border-zinc-900 hover:border-zinc-700"
              }`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {c.featured && (
                <div className="absolute -top-3 left-8 bg-accent text-black text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  Рекомендуем
                </div>
              )}

              <div className="flex items-center justify-between mb-6">
                <h3 className="font-[var(--font-heading)] text-2xl font-700 group-hover:text-accent transition-colors duration-300">
                  {c.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 text-accent/70 text-sm mb-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {c.duration}
              </div>

              <p className="text-zinc-600 text-sm leading-relaxed mb-8">{c.desc}</p>

              <ul className="space-y-3 mb-10 flex-1">
                {c.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-zinc-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-zinc-800">
                <span className="font-[var(--font-heading)] text-3xl font-800 text-accent">{c.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
