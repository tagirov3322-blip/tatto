import type { Metadata } from "next";
import { Syne, Manrope } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Клякса — тату и пирсинг студия",
  description:
    "Тату и пирсинг студия Клякса. Запишись онлайн и получи бесплатную консультацию.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${syne.variable} ${manrope.variable} scroll-smooth`}>
      <body className="min-h-screen bg-black text-white font-[var(--font-manrope)] antialiased">
        {children}
      </body>
    </html>
  );
}
