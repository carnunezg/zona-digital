import { Check, Plus } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { WhatsAppButton } from "./WhatsAppButton";
import { CountUp, DecoCircle, Section, SectionHeader, stagger } from "./ui";

export function Plans({ d }: { d: Dictionary }) {
  const p = d.plans;
  return (
    <Section id="planes" labelledBy="plans-title">
      <DecoCircle className="top-1/4 -right-1/2 w-[90%]" />
      <div className="relative">
        <SectionHeader
          id="plans-title"
          eyebrow={p.eyebrow}
          title={
            <>
              {p.titleA} <span className="text-accent">{p.titleB}</span>
            </>
          }
          subtitle={p.subtitle}
        />

        <p
          data-reveal
          style={stagger(3)}
          className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-accent/50 bg-card px-4 py-2 text-sm font-bold text-ink shadow-[0_0_30px_-10px_rgba(46,196,230,0.6)]"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
          </span>
          {p.launch}
        </p>

        <ul className="mt-12 space-y-7">
          {p.items.map((plan, i) => {
            const f = plan.featured;
            return (
              <li key={plan.name} data-reveal style={stagger(i, 140)}>
                <div
                  data-spotlight
                  className={`lift relative rounded-3xl p-7 sm:p-9 ${
                    f
                      ? "glow-border border-[3px] border-brand bg-feat text-feat-ink lg:scale-[1.02]"
                      : "border border-line bg-card text-ink hover:border-accent/50"
                  }`}
                >
                  {f && (
                    <span className="absolute -top-4 left-7 z-10 rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold tracking-[0.15em] text-on-brand uppercase shadow-lg">
                      {p.popular}
                    </span>
                  )}
                  <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
                    <div>
                      <h3 className="display text-4xl sm:text-5xl">{plan.name}</h3>
                      <p className={`mt-3 max-w-2xl text-lg ${f ? "text-feat-muted" : "text-muted"}`}>
                        {plan.description}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                        {plan.features.map((feat, j) => (
                          <li
                            key={feat}
                            data-reveal
                            style={stagger(j, 80, 350)}
                            className="flex items-center gap-2 text-sm font-bold"
                          >
                            <Check
                              aria-hidden
                              strokeWidth={3}
                              className={`icon-draw h-4 w-4 ${f ? "text-feat-accent" : "text-accent"}`}
                            />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-4 lg:items-end lg:text-right">
                      <div>
                        <p className={`text-sm font-bold ${f ? "text-feat-muted" : "text-muted"}`}>{plan.priceLabel}</p>
                        {plan.oldPrice && (
                          <p className={`mt-1 text-xl font-bold ${f ? "text-feat-muted" : "text-muted"}`}>
                            <span className="sr-only">{p.regularPrice}: </span>
                            <del className="decoration-2 decoration-[#e5484d]">{plan.oldPrice}</del>
                            <span className="sr-only">. {p.launchPrice}:</span>
                          </p>
                        )}
                        <CountUp
                          value={plan.price}
                          from={plan.oldPrice}
                          className={`display block text-6xl tabular-nums sm:text-7xl ${
                            f ? "text-feat-accent" : plan.price.startsWith("$") ? "text-ink" : "text-accent"
                          }`}
                        />
                      </div>
                      <WhatsAppButton
                        message={plan.message}
                        variant={f ? "solid" : "outline"}
                        loop={f}
                        className={f ? "" : "light:bg-bg"}
                      >
                        {plan.cta}
                      </WhatsAppButton>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <p
          data-reveal
          className="mt-7 flex items-start gap-3 rounded-2xl border-2 border-dashed border-line px-6 py-5 text-lg text-ink transition hover:border-accent/60"
        >
          <Plus aria-hidden className="mt-1 h-5 w-5 shrink-0 text-accent" />
          <span>
            {p.monthlyA} <strong>{p.monthlyB}</strong>
            {p.monthlyC}{" "}
            <a href="#mantencion" className="font-bold text-accent underline-offset-4 hover:underline">
              {p.monthlyPrice}
            </a>
            .
          </span>
        </p>
      </div>
    </Section>
  );
}
