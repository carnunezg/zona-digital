import { localePath, locales, type Locale } from "@/i18n/locales";

const names: Record<Locale, string> = { es: "Español", en: "English" };

export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  return (
    <nav aria-label={label} className="flex rounded-xl border border-line bg-card p-1 text-xs font-bold">
      {locales.map((l) => (
        <a
          key={l}
          href={localePath(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "page" : undefined}
          aria-label={names[l]}
          className={
            l === lang
              ? "rounded-lg bg-brand px-2.5 py-1.5 text-on-brand"
              : "rounded-lg px-2.5 py-1.5 text-muted transition hover:text-ink"
          }
        >
          {l.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
