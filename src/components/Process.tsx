import type { Dictionary } from "@/i18n/es";
import { Section, SectionHeader, stagger } from "./ui";

export function Process({ d }: { d: Dictionary }) {
  const p = d.process;
  return (
    <Section id="como-trabajo" labelledBy="process-title" className="bg-bg-2">
      <SectionHeader id="process-title" eyebrow={p.eyebrow} title={p.title} />
      <div className="relative mt-14">
        {/* Línea que une los pasos y se dibuja al aparecer */}
        <div
          aria-hidden
          data-reveal="line"
          className="absolute top-[3.5rem] right-[12%] left-[12%] hidden h-0.5 bg-linear-to-r from-brand via-accent to-brand lg:block"
        />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.steps.map((s, i) => (
            <li key={s.title} data-reveal style={stagger(i, 180, 200)}>
              <div
                data-spotlight
                className="group lift relative h-full rounded-3xl elev border border-line bg-card p-7 hover:border-accent/50"
              >
                <span
                  aria-hidden
                  className="display relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-3xl text-on-brand shadow-[0_10px_30px_-10px_rgba(46,196,230,0.8)] transition duration-500 group-hover:-rotate-6 group-hover:scale-110"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
