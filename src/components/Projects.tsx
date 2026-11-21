import { ArrowUpRight, Quote } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { WhatsAppButton } from "./WhatsAppButton";
import { Section, SectionHeader, stagger } from "./ui";

type Mock = Dictionary["projects"]["mock"];

/** Marco de navegador con contenido de ejemplo (datos ficticios). */
function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="overflow-hidden rounded-2xl border border-line bg-white text-[#0B1530] shadow-lg transition duration-700 group-hover:-rotate-1 group-hover:scale-[1.03]"
    >
      <div className="flex items-center gap-1.5 bg-[#E9EDF5] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
      </div>
      <div className="p-4 text-xs">{children}</div>
    </div>
  );
}

function Stats({ stats }: { stats: string[][] }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {stats.map(([label, value]) => (
        <div key={label} className="rounded-lg bg-[#F3F5FA] px-3 py-2">
          <div className="text-[0.65rem] font-semibold tracking-wide text-[#5B6684] uppercase">{label}</div>
          <div className="text-lg font-bold">{value}</div>
        </div>
      ))}
    </div>
  );
}

function CreativeMock({ m }: { m: Mock["creative"] }) {
  const week = [3, 5, 4, 7, 6, 9, 8];
  return (
    <BrowserFrame>
      <div className="mb-3 font-bold">{m.title}</div>
      <Stats stats={m.stats} />
      <div className="mt-3 flex h-20 items-end gap-1.5">
        {week.map((v, i) => (
          <div
            key={i}
            style={{ height: `${v * 10}%`, "--i": i } as React.CSSProperties}
            className={`grow-on-reveal flex-1 rounded-t ${i === 5 ? "bg-[#2EC4E6]" : "bg-[#DCE1EE]"}`}
          />
        ))}
      </div>
    </BrowserFrame>
  );
}

function TransportMock({ m }: { m: Mock["transport"] }) {
  return (
    <BrowserFrame>
      <div className="mb-3 font-bold">{m.title}</div>
      <Stats stats={m.stats} />
      <table className="mt-3 w-full text-left">
        <thead className="text-[0.65rem] tracking-wide text-[#5B6684] uppercase">
          <tr>
            {m.cols.map((c) => (
              <th key={c} className="pb-1 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {m.rows.map((r) => (
            <tr key={r[0]} className="border-t border-[#E3E7F0]">
              <td className="py-1.5 font-bold">{r[0]}</td>
              <td className="py-1.5">{r[1]}</td>
              <td className="py-1.5 text-[#0B7FA3]">{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </BrowserFrame>
  );
}

export function Projects({ d }: { d: Dictionary }) {
  const p = d.projects;
  return (
    <Section id="proyectos" labelledBy="projects-title">
      <SectionHeader id="projects-title" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

      {/* Para agregar un caso nuevo: suma un elemento en projects.items (es.ts y en.ts). */}
      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {p.items.map((item, i) => (
          <li
            key={item.id}
            data-reveal
            data-spotlight
            style={stagger(i, 150)}
            className="group lift flex flex-col rounded-3xl border border-line bg-card p-6 hover:border-accent/50"
          >
            {item.id === "transporte" ? (
              <TransportMock m={p.mock.transport} />
            ) : (
              <CreativeMock m={p.mock.creative} />
            )}
            <p className="mt-6 text-xs font-bold tracking-[0.18em] text-accent uppercase">{item.type}</p>
            <h3 className="display mt-2 text-3xl text-ink">{item.name}</h3>
            <p className="mt-3 text-muted">{item.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-bold text-ink">
                  {t}
                </li>
              ))}
            </ul>
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-bold text-accent hover:underline"
              >
                {p.visit} <span className="sr-only">: {item.name}</span>
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </a>
            )}
          </li>
        ))}
        <li
          data-reveal
          style={stagger(2, 150)}
          className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-line p-8 transition duration-500 hover:border-accent hover:bg-card/50"
        >
          <h3 className="display text-4xl text-ink">{p.nextTitle}</h3>
          <p className="mt-3 text-muted">{p.nextText}</p>
          <div className="mt-6">
            <WhatsAppButton message={d.cta.defaultMessage}>{p.nextCta}</WhatsAppButton>
          </div>
        </li>
      </ul>

      {/* Testimonios: aparecen automáticamente cuando agregues alguno en projects.testimonials */}
      {p.testimonials.length > 0 && (
        <div className="mt-20">
          <h3 className="display text-4xl text-ink sm:text-5xl">{p.testimonialsTitle}</h3>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {p.testimonials.map((t) => (
              <li key={t.name} data-reveal className="rounded-3xl border border-line bg-card p-7">
                <figure>
                  <Quote aria-hidden className="h-7 w-7 text-accent" />
                  <blockquote className="mt-4 text-lg text-ink">{t.quote}</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <strong className="text-ink">{t.name}</strong>
                    <span className="text-muted"> · {t.business}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}
