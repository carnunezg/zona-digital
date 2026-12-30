"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { LangSwitch } from "./LangSwitch";
import { WhatsAppButton } from "./WhatsAppButton";
import { localePath, type Locale } from "@/i18n/locales";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Link = { href: string; label: string };
type Props = {
  lang: Locale;
  nav: Link[];
  navMore: Link[];
  tagline: string;
  cta: string;
  ctaShort: string;
  waMessage: string;
  a11y: {
    menuOpen: string;
    menuClose: string;
    theme: string;
    language: string;
    mainNav: string;
    home: string;
  };
};

export function Header({ lang, nav, navMore, tagline, cta, ctaShort, waMessage, a11y }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  // Menú móvil: bloquea el fondo, se cierra con Escape (devolviendo el foco) y al pasar a pantalla ancha
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const wide = window.matchMedia("(min-width: 80rem)");
    root.setAttribute("data-menu-open", "");
    behind.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.removeAttribute("data-menu-open");
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  // Sección actual: la que cruza la mitad de la pantalla
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setActive(href);
          else setActive((current) => (current === href ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = (href: string) => (href === active ? "true" : undefined);

  return (
    <header className="glass sticky top-0 z-40 border-b border-line/70">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href={localePath(lang)} aria-label={a11y.home} className="flex min-h-11 shrink-0 items-center">
          <Logo tagline={tagline} compact />
        </a>

        <nav aria-label={a11y.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-5">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current(item.href)}
                  className="nav-link block rounded-none px-1 py-2.5 text-sm font-semibold whitespace-nowrap text-muted hover:text-ink"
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
            className="hidden h-11 items-center gap-2 rounded-xl bg-brand px-4 text-sm font-bold whitespace-nowrap text-on-brand transition hover:brightness-110 md:inline-flex"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            {ctaShort}
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? a11y.menuClose : a11y.menuOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-card text-ink transition hover:border-accent hover:text-accent xl:hidden"
          >
            {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="menu-sheet absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-bg xl:hidden"
      >
        <nav aria-label={a11y.mainNav} className="mx-auto flex min-h-full max-w-6xl flex-col px-4 pt-2 pb-6 sm:px-6">
          <ul>
            {[...nav, ...navMore].map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={current(item.href)}
                  className="flex min-h-13 items-center text-lg font-bold text-ink transition-colors hover:text-accent aria-[current]:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-4 pt-6">
            <div className="sm:hidden">
              <LangSwitch lang={lang} label={a11y.language} />
            </div>
            <WhatsAppButton message={waMessage} size="lg">
              {cta}
            </WhatsAppButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
