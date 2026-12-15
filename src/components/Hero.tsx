import { ArrowRight, Calendar, LayoutDashboard, Mail, MapPin, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import type { Locale } from "@/i18n/locales";
import { BookingDemo } from "./BookingDemo";
import { WhatsAppButton } from "./WhatsAppButton";
import { DecoCircle, IconBox, stagger } from "./ui";

const benefitIcons = [Calendar, LayoutDashboard, Mail, ShieldCheck];

export function Hero({ d, lang }: { d: Dictionary; lang: Locale }) {
  const h = d.hero;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-24">
      {/* Fondo: círculo de marca + luces en movimiento */}
      <DecoCircle className="top-[28%] -right-[30%] w-[110%] sm:-right-[15%] sm:w-[75%]" />
      <div
        aria-hidden
        className="aurora -top-56 right-[-15%] h-[44rem] w-[44rem]"
        style={{ "--c": "#2ec4e6" } as React.CSSProperties}
      />
      <div
        aria-hidden
        className="aurora top-[40%] -left-56 h-[38rem] w-[38rem]"
        style={{ "--c": "#3b5bdb", animationDelay: "-6s" } as React.CSSProperties}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <p
          style={stagger(0)}
          className="enter inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm font-semibold text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          <MapPin aria-hidden className="h-4 w-4 text-accent" />
          {d.brand.area}
        </p>

        <h1 id="hero-title" className="display mt-6 text-[clamp(3.6rem,13vw,8.5rem)] text-ink">
          <span className="line-mask">
            <span className="line-in" style={stagger(0, 0, 0)}>
              {h.titleA}
            </span>
          </span>
          <span className="line-mask">
            <span className="text-shine inline-block" style={stagger(0, 0, 60)}>
              {h.titleB}
            </span>
          </span>
          <span className="line-mask">
            <span className="line-in" style={stagger(0, 0, 120)}>
              {h.titleC}
            </span>
          </span>
        </h1>

        <p style={stagger(0, 0, 250)} className="enter mt-6 max-w-2xl text-xl text-ink/90 sm:text-2xl">
          {h.subtitle}
        </p>
        <p style={stagger(0, 0, 320)} className="enter mt-3 max-w-2xl text-base text-muted sm:text-lg">
          {h.lead}
        </p>

        <div style={stagger(0, 0, 400)} className="enter mt-7 flex flex-wrap items-center gap-2.5">
          <span className="eyebrow mr-2">{h.idealFor}</span>
          <ul className="flex flex-wrap gap-2.5">
            {h.tags.map((t, i) => (
              <li
                key={t}
                style={stagger(i, 70, 450)}
                className="enter rounded-full border border-line bg-bg px-4 py-1.5 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div style={stagger(0, 0, 550)} className="enter mt-8 flex flex-col gap-3 sm:flex-row">
          <WhatsAppButton message={d.cta.defaultMessage} size="lg" loop>
            {d.cta.whatsapp}
          </WhatsAppButton>
          <a
            href="#planes"
            className="group inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-card px-6 py-4 text-base font-bold text-ink transition hover:border-accent hover:text-accent sm:text-lg"
          >
            {h.secondary}
            <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-16 sm:mt-20">
          <BookingDemo t={h.demo} lang={lang} />
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {h.benefits.map((b, i) => {
            const Icon = benefitIcons[i];
            return (
              <li
                key={b}
                data-reveal
                style={stagger(i, 110)}
                className="group flex items-center gap-4 text-lg font-bold text-ink"
              >
                <IconBox>
                  <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                </IconBox>
                {b}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
