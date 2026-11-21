"use client";

import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitch } from "./LangSwitch";
import { localePath, type Locale } from "@/i18n/locales";
import { whatsappLink } from "@/lib/site";

type Props = {
  lang: Locale;
  nav: { href: string; label: string }[];
  tagline: string;
  cta: string;
  ctaShort: string;
  waMessage: string;
  a11y: { menuOpen: string; menuClose: string; theme: string; language: string; mainNav: string; home: string };
};

export function Header({ lang, nav, tagline, cta, ctaShort, waMessage, a11y }: Props) {
  const [open, setOpen] = useState(false);

  // Cerrar el menú móvil con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href={localePath(lang)} aria-label={a11y.home} className="shrink-0">
          <Logo tagline={tagline} compact />
        </a>

        <nav aria-label={a11y.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-link rounded-none px-1 py-2 text-sm font-semibold whitespace-nowrap text-muted hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LangSwitch lang={lang} label={a11y.language} />
          </div>
          <ThemeToggle label={a11y.theme} />
          <a
            href={whatsappLink(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold whitespace-nowrap text-on-brand transition hover:brightness-110 md:inline-flex"
          >
            <MessageCircle aria-hidden className="h-4.5 w-4.5" />
            <span className="2xl:hidden">{ctaShort}</span>
            <span className="hidden 2xl:inline">{cta}</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? a11y.menuClose : a11y.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink lg:hidden"
          >
            {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg lg:hidden">
        <nav aria-label={a11y.mainNav} className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-base font-semibold text-ink hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
            <LangSwitch lang={lang} label={a11y.language} />
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-on-brand"
            >
              <MessageCircle aria-hidden className="h-4.5 w-4.5" />
              {cta}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
