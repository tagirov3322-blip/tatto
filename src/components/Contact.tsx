"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20">
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">Контакты</span>
          <h2 className="font-[var(--font-heading)] text-6xl sm:text-8xl lg:text-9xl font-800 tracking-tighter mt-2 leading-[0.85]">
            Get in<br /><span className="text-accent">touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form — takes 3 cols */}
          <div className="lg:col-span-3 bg-zinc-950 rounded-3xl border border-zinc-900 p-8 md:p-10">
            <h3 className="font-[var(--font-heading)] text-2xl font-700 mb-8">Записаться на сеанс</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Имя" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-3.5 text-white placeholder-zinc-700 focus:outline-none focus:border-accent transition-colors duration-200" />
                <input type="tel" placeholder="Телефон" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-3.5 text-white placeholder-zinc-700 focus:outline-none focus:border-accent transition-colors duration-200" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-3.5 text-zinc-500 focus:outline-none focus:border-accent transition-colors duration-200 cursor-pointer">
                  <option value="">Услуга</option>
                  <option value="tattoo">Тату</option>
                  <option value="piercing">Пирсинг</option>
                  <option value="consultation">Консультация</option>
                </select>
                <select className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-3.5 text-zinc-500 focus:outline-none focus:border-accent transition-colors duration-200 cursor-pointer">
                  <option value="">Мастер</option>
                  <option value="evgeniy">Евгений</option>
                  <option value="anna">Анна</option>
                  <option value="katrin">Катрин</option>
                  <option value="any">Не важно</option>
                </select>
              </div>
              <textarea placeholder="Опишите идею или пожелания" rows={4} className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-3.5 text-white placeholder-zinc-700 focus:outline-none focus:border-accent transition-colors duration-200 resize-none" />
              <button type="submit" className="w-full bg-accent hover:bg-white text-black font-bold uppercase tracking-widest py-4 rounded-full transition-all duration-300 cursor-pointer">
                Отправить заявку
              </button>
            </form>
          </div>

          {/* Info — takes 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="space-y-6">
              {[
                { label: "Адрес", value: "г. Москва, ул. Примерная, д. 1" },
                { label: "Телефон", value: "+7 900 123 45 67", href: "tel:+79001234567" },
                { label: "Email", value: "info@klyaksa.studio", href: "mailto:info@klyaksa.studio" },
                { label: "Режим работы", value: "Пн–Вс: 10:00 – 22:00" },
              ].map((item) => (
                <div key={item.label} className="group">
                  <p className="text-zinc-700 text-xs uppercase tracking-[0.2em] mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-white hover:text-accent transition-colors duration-200 cursor-pointer font-medium">{item.value}</a>
                  ) : (
                    <p className="text-white font-medium">{item.value}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex gap-3">
              {[
                { label: "Instagram", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
                { label: "Telegram", d: "M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" },
                { label: "VK", d: "M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.391 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.714-1.033-1.01-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.27-1.422 2.18-3.61 2.18-3.61.119-.254.322-.491.762-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.779 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.49-.085.744-.576.744z" },
              ].map((s) => (
                <a key={s.label} href="#" className="w-11 h-11 rounded-xl bg-zinc-900 hover:bg-accent/10 border border-zinc-800 hover:border-accent/30 flex items-center justify-center text-zinc-500 hover:text-accent transition-all duration-300 cursor-pointer" aria-label={s.label}>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={s.d} /></svg>
                </a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-zinc-900 h-48 bg-zinc-950 flex items-center justify-center flex-1">
              <p className="text-zinc-700 text-sm">Карта будет здесь</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
