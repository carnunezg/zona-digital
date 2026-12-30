import { ChevronDown } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { Section, SectionHeader, stagger } from "./ui";

export function Faq({ d }: { d: Dictionary }) {
  const f = d.faq;
  return (
    <Section id="preguntas" labelledBy="faq-title" className="bg-bg-2">
      <SectionHeader id="faq-title" eyebrow={f.eyebrow} title={f.title} />
      <div className="mt-10 space-y-3">
        {f.items.map((item, i) => (
          <details
            key={item.q}
            data-reveal
            style={stagger(i, 80)}
            className="group rounded-2xl elev border border-line bg-card hover:border-accent/40 open:border-accent/60 open:shadow-[0_20px_50px_-30px_rgba(46,196,230,0.5)]"
          >
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-lg font-bold text-ink">
              {item.q}
              <ChevronDown aria-hidden className="faq-chevron h-5 w-5 shrink-0 text-accent transition-transform" />
            </summary>
            <p className="px-6 pb-6 text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
