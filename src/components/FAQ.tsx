"use client";

import { useState, useEffect, useRef } from "react";

const faqs = [
  { q: "Как происходит работа от эскиза до реализации?", a: "Свяжись с нами, обсудим идею и подберём мастера. Нет эскиза — нарисуем, есть — адаптируем. После консультации вносишь предоплату. Перед сеансом утверждаем эскиз и приступаем. После — мастер на связи до полного заживления." },
  { q: "Что нельзя делать до и после сеанса?", a: "До: не пить алкоголь 24 часа, выспаться и поесть. После: не мочить 3-4 часа, не посещать баню 2 недели, не загорать, обрабатывать кремом по рекомендации мастера." },
  { q: "В каких стилях вы работаете?", a: "Реализм, традишнл, нео-традишнл, блэкворк, дотворк, минимализм, лайнворк, акварель, треш-полька, орнаментальный и другие." },
  { q: "Как подготовиться к сеансу?", a: "Выспись, поешь, надень удобную одежду. Увлажняй кожу за неделю. Без алкоголя и кроверазжижающих." },
  { q: "Есть ли возрастные ограничения?", a: "С 18 лет. Для 16-17 лет — письменное согласие и присутствие родителей." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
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
    <section ref={ref} id="faq" className="py-32 px-6 md:px-10 bg-zinc-950/50">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3 lg:sticky lg:top-32 lg:self-start" data-animate>
            <h2 className="font-[var(--font-heading)] text-7xl sm:text-9xl font-800 tracking-tighter leading-[0.85]">
              F<span className="text-accent">A</span>Q
            </h2>
            <p className="text-zinc-500 text-base mt-6 leading-relaxed">
              Вопросы, которые волнуют наших клиентов
            </p>
          </div>

          <div className="lg:w-2/3 space-y-0">
            {faqs.map((faq, i) => (
              <div
                key={i}
                data-animate
                className={`opacity-0 translate-y-8 border-b border-zinc-800/50 ${i === 0 ? "border-t" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-start gap-6 py-6 text-left cursor-pointer group"
                >
                  <span className={`font-[var(--font-heading)] text-base font-700 shrink-0 mt-1 transition-colors duration-300 ${
                    open === i ? "text-accent" : "text-zinc-800"
                  }`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`text-lg font-medium flex-1 transition-colors duration-300 ${
                    open === i ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}>
                    {faq.q}
                  </span>
                  <div className={`mt-1.5 shrink-0 transition-transform duration-500 ${open === i ? "rotate-45" : ""}`}>
                    <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-500 ${
                  open === i ? "max-h-60 opacity-100 pb-6" : "max-h-0 opacity-0"
                }`}>
                  <p className="text-zinc-500 leading-relaxed pl-12 sm:pl-[3.25rem] pr-8">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
