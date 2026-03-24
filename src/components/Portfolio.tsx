"use client";

import { useEffect, useRef } from "react";

const works = Array.from({ length: 6 }, (_, i) => i + 1);

export default function Portfolio() {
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
    <section ref={ref} id="portfolio" className="py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20" data-animate>
          <div>
            <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
              Портфолио
            </span>
            <h2 className="font-[var(--font-heading)] text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tighter mt-2 leading-[0.85]">
              Наши
              <br />
              <span className="text-accent">работы</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-sm text-base leading-relaxed md:pb-4">
            Каждая работа — это история. Мы вкладываем душу в каждый эскиз и доводим его до совершенства.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {works.map((id, i) => (
            <div
              key={id}
              data-animate
              className={`opacity-0 translate-y-8 group relative overflow-hidden rounded-2xl cursor-pointer border border-zinc-900 hover:border-accent/30 transition-all duration-500 ${
                i === 0 || i === 3 ? "row-span-2 aspect-[3/5]" : "aspect-square"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-zinc-950" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-[var(--font-heading)] text-8xl font-800 text-zinc-900 group-hover:text-accent/10 group-hover:scale-110 transition-all duration-700">
                  {String(id).padStart(2, "0")}
                </span>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-8 h-[2px] bg-accent mb-3" />
                  <p className="text-white text-sm font-semibold">Работа #{id}</p>
                  <p className="text-zinc-500 text-xs mt-1">Нажми для просмотра</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
