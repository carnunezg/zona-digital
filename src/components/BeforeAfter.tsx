import { Check, MapPin, X } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { WhatsAppButton } from "./WhatsAppButton";
import { DecoCircle, IconBox, Section, splitWords, stagger } from "./ui";

export function BeforeAfter({ d }: { d: Dictionary }) {
  const b = d.beforeAfter;
  return (
    <Section id="servicios" labelledBy="ba-title" className="bg-bg-2">
      <DecoCircle className="top-1/3 -left-1/2 w-[90%]" />
      <div className="relative">
        <p data-reveal className="eyebrow">
          {b.eyebrow}
        </p>
        <h2
          id="ba-title"
          data-reveal
          className="split-title display mt-3 max-w-4xl text-5xl text-ink sm:text-6xl lg:text-7xl"
        >
          {splitWords(
            <>
              {b.titleA} <span className="text-accent">{b.titleB}</span>
            </>,
          )}
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div data-reveal="left">
            <div className="h-full rounded-3xl elev border border-line bg-card p-7 opacity-95 sm:p-9">
              <h3 className="display text-4xl text-muted">{b.beforeTitle}</h3>
              <ul className="mt-6 space-y-5">
                {b.before.map((item, i) => (
                  <li key={item} data-reveal style={stagger(i, 120, 300)} className="flex gap-3 text-lg text-ink/90">
                    <X aria-hidden className="mt-1 h-5 w-5 shrink-0 text-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div data-reveal="right" style={stagger(1, 150)}>
            <div className="glow-border lift h-full rounded-3xl border-[3px] border-brand bg-feat p-7 text-feat-ink sm:p-9">
              <h3 className="display text-4xl text-feat-accent">{b.afterTitle}</h3>
              <ul className="mt-6 space-y-5">
                {b.after.map((item, i) => (
                  <li key={item} data-reveal style={stagger(i, 120, 500)} className="flex gap-3 text-lg font-bold">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-feat-accent/15">
                      <Check aria-hidden className="icon-draw h-4 w-4 text-feat-accent" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div data-reveal="zoom" className="mt-5">
          <div
            data-spotlight
            className="group lift flex flex-col gap-5 rounded-3xl elev border border-line bg-card p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <IconBox solid>
              <MapPin aria-hidden className="h-6 w-6" />
            </IconBox>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-ink">{b.diagTitle}</h3>
              <p className="mt-1 text-muted">{b.diagText}</p>
            </div>
            <WhatsAppButton message={b.diagMessage} loop>
              {b.diagCta}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
