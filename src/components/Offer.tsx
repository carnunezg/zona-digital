import { BadgeCheck, Wallet } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import type { Locale } from "@/i18n/locales";
import { OFFER_MIN, money } from "@/lib/offer";
import { OfferForm } from "./OfferForm";
import { OfferShowcase } from "./OfferShowcase";
import { DecoCircle, Section, SectionHeader, stagger } from "./ui";

/** "Propón tu precio": presentación animada + formulario de propuesta. */
export function Offer({ d, lang }: { d: Dictionary; lang: Locale }) {
  const o = d.offer;
  const min = money(OFFER_MIN, lang);
  return (
    <Section id="propon-tu-precio" labelledBy="offer-title">
      <DecoCircle className="-bottom-1/3 -left-1/3 w-[70%]" />
      <div className="relative">
        <SectionHeader
          id="offer-title"
          eyebrow={o.eyebrow}
          title={
            <>
              {o.titleA} <span className="text-accent">{o.titleB}</span>
            </>
          }
          subtitle={o.subtitle}
        />
        <ul data-reveal style={stagger(3)} className="mt-6 flex flex-wrap gap-3">
          <li className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-card px-4 py-2 text-sm font-bold text-ink">
            <BadgeCheck aria-hidden className="h-4.5 w-4.5 text-accent" />
            {o.minNote.replace("{min}", min)}
          </li>
          <li className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-bold text-ink">
            <Wallet aria-hidden className="h-4.5 w-4.5 text-accent" />
            {o.pay}
          </li>
        </ul>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-14">
          <div data-reveal="left" className="min-w-0">
            <OfferShowcase t={o.show} lang={lang} />
          </div>
          <div data-reveal="right" style={stagger(1, 150)} className="min-w-0">
            <OfferForm t={o.form} lang={lang} />
            <p className="mt-4 text-[0.9375rem] text-muted">
              {o.simpleNote.replace("{price}", d.plans.items[0].price)}{" "}
              <a href="#planes" className="font-bold text-accent underline-offset-4 hover:underline">
                {o.simpleCta}
              </a>
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
