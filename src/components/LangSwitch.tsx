"use client";

import { localePath, locales, type Locale } from "@/i18n/locales";

const names: Record<Locale, string> = { es: "Español", en: "English" };

/** Cambia de idioma conservando la sección en la que está la persona. */
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  function keepSection(e: React.MouseEvent<HTMLAnchorElement>, l: Locale) {
    const middle = window.innerHeight / 2;
    const section = [...document.querySelectorAll("main > section[id]")].find((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= middle && r.bottom > middle;
    });
    e.currentTarget.href = localePath(l) + (section ? `#${section.id}` : "");
  }

  return (
    <nav aria-label={label} className="flex w-fit rounded-xl border border-line bg-card p-1 text-xs font-bold">
      {locales.map((l) => (
        <a
          key={l}
          href={localePath(l)}
          hrefLang={l}
          lang={l}
          onClick={(e) => keepSection(e, l)}
          aria-current={l === lang ? "page" : undefined}
          aria-label={names[l]}
          className="inline-flex h-8.5 min-w-10 items-center justify-center rounded-lg px-2.5 text-muted transition hover:text-ink aria-[current]:bg-brand aria-[current]:text-on-brand"
        >
          {l.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
