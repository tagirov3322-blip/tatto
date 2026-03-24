"use client";

import { useEffect, useRef } from "react";

const artists = [
  { name: "Евгений", since: "2017", specialty: "Реализм, портреты", initial: "Е" },
  { name: "Анна", since: "2021", specialty: "Минимализм, лайнворк", initial: "А" },
  { name: "Катрин", since: "2021", specialty: "Блэкворк, орнаменты", initial: "К" },
];

export default function Artists() {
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
    <section ref={ref} id="artists" className="py-32 px-6 md:px-10 relative overflow-hidden">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 select-none pointer-events-none text-center hidden lg:block">
        <span className="font-[var(--font-heading)] text-[18rem] font-800 text-zinc-950 tracking-tighter leading-none">
          TEAM
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <div className="text-center mb-20" data-animate>
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">Команда</span>
          <h2 className="font-[var(--font-heading)] text-6xl sm:text-8xl font-800 tracking-tighter mt-2">
            Наши <span className="text-accent">мастера</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {artists.map((a, i) => (
            <div key={a.name} data-animate className="opacity-0 translate-y-8 group cursor-pointer" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-zinc-950 border border-zinc-900 group-hover:border-accent/30 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[var(--font-heading)] text-[12rem] font-800 text-zinc-900/80 group-hover:text-accent/10 transition-colors duration-700 select-none">{a.initial}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex items-center gap-2 text-accent">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                    <span className="text-sm font-medium">Instagram</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-sm border border-zinc-800 rounded-full px-3 py-1">
                  <span className="text-zinc-400 text-xs">с {a.since}</span>
                </div>
              </div>
              <h3 className="font-[var(--font-heading)] text-2xl font-700 group-hover:text-accent transition-colors duration-300">{a.name}</h3>
              <p className="text-zinc-600 text-sm mt-1">{a.specialty}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
