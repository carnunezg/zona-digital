import Image from "next/image";
import type { Dictionary } from "@/i18n/es";
import { site } from "@/lib/site";
import { LogoMark } from "./Logo";
import { Section, stagger } from "./ui";

export function About({ d }: { d: Dictionary }) {
  const a = d.about;
  return (
    <Section id="sobre-mi" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        {/* Foto: define site.photo en src/lib/site.ts para reemplazar el espacio reservado */}
        <div data-reveal="left" className="relative mx-auto w-full max-w-sm px-3 pt-3 pb-6 sm:px-0">
          {/* Marco de marca: placa celeste desplazada detrás de la foto + cuadrado "cursor" del logo */}
          <div
            aria-hidden
            className="absolute inset-x-6 top-0 bottom-3 translate-x-4 rotate-3 rounded-3xl bg-brand opacity-90 sm:inset-x-3"
          />
          <div aria-hidden className="absolute -right-1 bottom-0 z-20 h-8 w-8 bg-cream shadow-lg sm:-right-4" />

          <div
            data-tilt
            className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border-2 border-brand bg-card shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
          >
            {site.photo ? (
              <Image
                src={site.photo}
                alt={a.photoAlt}
                fill
                sizes="(min-width: 640px) 384px, 90vw"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                <LogoMark animate className="h-20 w-20 opacity-90" />
                <p className="text-sm font-semibold text-muted">{a.photoPlaceholder}</p>
              </div>
            )}
            {/* Degradado inferior para que el nombre se lea sobre la foto */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy/90 via-navy/40 to-transparent"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-navy/90 px-4 py-3">
              <LogoMark animate className="h-9 w-9 shrink-0" />
              <div className="leading-tight">
                <p className="font-bold text-cream">{a.name}</p>
                <p className="text-sm text-[#A9B3CC]">{a.role}</p>
              </div>
            </div>
          </div>
        </div>

        <div data-reveal="right" style={stagger(1, 150)}>
          <p className="eyebrow">{a.eyebrow}</p>
          <h2 id="about-title" className="display mt-3 text-5xl text-ink sm:text-6xl">
            {a.title}
          </h2>
          {a.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-5 text-lg text-muted">
              {p}
            </p>
          ))}
          <div className="mt-8 rounded-3xl elev border border-line bg-card p-6">
            <h3 className="text-xl font-bold text-ink">{a.whyTitle}</h3>
            <p className="mt-2 text-muted">{a.whyText}</p>
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {a.facts.map((f, i) => (
              <div key={f.label} data-reveal="zoom" style={stagger(i, 120, 400)} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{f.label}</dt>
                <dd className="display text-4xl text-accent sm:text-5xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
