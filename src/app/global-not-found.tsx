import type { Metadata } from "next";
import { Anton, DM_Sans } from "next/font/google";
import { LogoMark } from "@/components/Logo";
import Link from "next/link";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: "Página no encontrada | Zona Digital",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es-CL" data-theme="dark" className={`${anton.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen items-center justify-center px-4">
        <main className="text-center">
          <LogoMark className="mx-auto h-16 w-16" />
          <p className="display mt-8 text-8xl text-accent">404</p>
          <h1 className="display mt-2 text-4xl text-ink">Página no encontrada</h1>
          <p className="mt-2 text-muted">Page not found</p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-xl bg-brand px-6 py-3 font-bold text-on-brand hover:brightness-110"
          >
            Volver al inicio
          </Link>
        </main>
      </body>
    </html>
  );
}
