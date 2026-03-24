export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-8 px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[var(--font-heading)] text-xl font-800 tracking-tighter">
          <span className="text-accent">К</span>лякса
        </span>
        <p className="text-zinc-700 text-sm">
          &copy; {new Date().getFullYear()} Клякса — тату и пирсинг студия
        </p>
      </div>
    </footer>
  );
}
