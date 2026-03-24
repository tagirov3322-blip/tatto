"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Pulsing glow in bottom-right
      const cx = w * 0.7;
      const cy = h * 0.6;
      const pulse = 1 + Math.sin(t * 0.5) * 0.2;
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 400 * pulse);
      grd.addColorStop(0, "rgba(34,197,94,0.08)");
      grd.addColorStop(0.5, "rgba(34,197,94,0.03)");
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, w, h);

      // Floating particles
      for (let i = 0; i < 60; i++) {
        const speed = 0.2 + (i % 5) * 0.1;
        const x = ((i * 137.5 + t * speed * 30) % (w + 40)) - 20;
        const y = ((i * 89.3 + Math.sin(t * 0.3 + i) * 60) % (h + 40)) - 20;
        const size = 1 + (i % 3);
        const alpha = 0.05 + Math.sin(t + i * 0.5) * 0.04;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34,197,94,${alpha})`;
        ctx.fill();
      }

      // Thin horizontal lines
      for (let i = 0; i < 5; i++) {
        const y = h * 0.2 + i * (h * 0.15) + Math.sin(t * 0.3 + i) * 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = `rgba(34,197,94,${0.03 + Math.sin(t + i) * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      t += 0.01;
      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-end overflow-hidden pb-20 md:pb-32">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Decorative large text background */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-10 select-none pointer-events-none hidden lg:block">
        <span className="font-[var(--font-heading)] text-[20rem] font-800 leading-none text-zinc-950 tracking-tighter">
          ink
        </span>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 w-full">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-[2px] bg-accent" />
            <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
              Тату & Пирсинг студия
            </span>
          </div>

          {/* Main title */}
          <h1 className="font-[var(--font-heading)] font-800 tracking-tighter leading-[0.85] mb-8">
            <span className="block text-[clamp(5rem,15vw,12rem)]">
              КЛЯ
            </span>
            <span className="block text-[clamp(5rem,15vw,12rem)] text-accent -mt-4 md:-mt-8">
              КСА
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-zinc-500 max-w-md mb-10 leading-relaxed">
            Запишись онлайн и получи{" "}
            <span className="text-white">бесплатную разработку эскиза</span>{" "}
            от мастера
          </p>

          {/* CTA row */}
          <div className="flex items-center gap-6">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-accent hover:bg-white text-black font-bold uppercase tracking-widest px-10 py-4 rounded-full transition-all duration-300 text-sm cursor-pointer"
            >
              Записаться
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#portfolio" className="text-zinc-500 hover:text-accent text-sm transition-colors cursor-pointer">
              Смотреть работы
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-12 mt-16 pt-8 border-t border-zinc-900">
          {[
            { num: "7+", label: "лет опыта" },
            { num: "3000+", label: "работ" },
            { num: "3", label: "мастера" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-[var(--font-heading)] text-3xl md:text-4xl font-800 text-accent">{s.num}</p>
              <p className="text-zinc-600 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
