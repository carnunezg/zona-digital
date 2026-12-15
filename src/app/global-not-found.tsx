import type { Metadata } from "next";
import Link from "next/link";
import { Anton, DM_Sans } from "next/font/google";
import { Logo } from "@/components/Logo";
import { DecoCircle } from "@/components/ui";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" });

export const metadata: Metadata = {
  title: `${es.notFound.title} | Zona Digital`,
  robots: { index: false },
};

// No sabemos en qué idioma venía la persona: español primero, inglés debajo.
export default function GlobalNotFound() {
  return (
    <html
      lang="es-CL"
      data-theme="dark"
      suppressHydrationWarning
      className={`${anton.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript({ anim: false }) }} />
      </head>
      <body className="relative overflow-x-hidden">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <DecoCircle className="top-[30%] -right-[20%] w-[80%]" />
          <div
            className="aurora -top-56 right-[-15%] h-[44rem] w-[44rem]"
            style={{ "--c": "#2ec4e6" } as React.CSSProperties}
          />
        </div>
        <div className="relative mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 py-5 sm:px-6">
          <Link href="/" aria-label={es.a11y.home} className="self-start">
            <Logo tagline={es.brand.tagline} compact />
          </Link>
          <main className="my-auto py-12">
            <p className="display text-8xl text-accent sm:text-9xl">404</p>
            <h1 className="display mt-2 max-w-3xl text-5xl text-ink sm:text-7xl">{es.notFound.title}</h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{es.notFound.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/" className="shine inline-flex items-center justify-center rounded-xl bg-brand px-6 py-4 font-bold text-on-brand transition hover:-translate-y-0.5 sm:text-lg">
                {es.notFound.back}
              </Link>
              <WhatsAppButton message={es.cta.defaultMessage} variant="outline" size="lg">
                {es.cta.whatsapp}
              </WhatsAppButton>
            </div>
            <div lang="en" className="mt-12 max-w-xl border-t border-line pt-5 text-muted">
              <p>
                <strong className="text-ink">{en.notFound.title}.</strong> {en.notFound.text}{" "}
                <Link href="/en" className="font-bold text-accent underline underline-offset-4">
                  {en.notFound.back}
                </Link>
              </p>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
