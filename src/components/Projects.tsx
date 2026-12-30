import { ArrowUpRight, Quote } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { ProjectShots } from "./ProjectShots";
import { WhatsAppButton } from "./WhatsAppButton";
import { Section, SectionHeader, stagger } from "./ui";

export function Projects({ d }: { d: Dictionary }) {
  const p = d.projects;
  return (
    <Section id="proyectos" labelledBy="projects-title">
      <SectionHeader id="projects-title" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

      {/* Para agregar un caso nuevo: suma un elemento en projects.items (es.ts y en.ts)
          y pon sus capturas en public/proyectos/. */}
      <ul className="mt-14 space-y-8">
        {p.items.map((item, i) => (
          <li key={item.id} data-reveal style={stagger(i, 150)}>
            <article
              data-spotlight
              className="group lift grid items-center gap-8 rounded-3xl elev border border-line bg-card p-5 hover:border-accent/50 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <ProjectShots
                  item={item}
                  t={{
                    view: p.viewShots,
                    close: p.closeShots,
                    desktop: p.desktopShot,
                    mobile: p.mobileShot,
                  }}
                />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#1E8E4E]/40 bg-[#1E8E4E]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#22a35a] light:text-[#16703b]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
                  </span>
                  {p.live}
                </span>
                <p className="mt-5 text-xs font-bold tracking-[0.18em] text-accent uppercase">{item.type}</p>
                <h3 className="display mt-2 text-4xl text-ink sm:text-5xl">{item.name}</h3>
                <p className="mt-4 text-lg text-muted">{item.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs font-bold text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-accent hover:underline"
                  >
                    {p.visit} <span className="sr-only">: {item.name}</span>
                    <ArrowUpRight aria-hidden className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="mt-6 text-sm text-muted">{p.privateNote}</p>
                )}
              </div>
            </article>
          </li>
        ))}
        <li
          data-reveal
          className="flex flex-col items-start gap-5 rounded-3xl border-2 border-dashed border-line p-8 transition duration-500 hover:border-accent hover:bg-card/50 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="display text-4xl text-ink">{p.nextTitle}</h3>
            <p className="mt-2 text-muted">{p.nextText}</p>
          </div>
          <WhatsAppButton message={d.cta.defaultMessage} className="shrink-0">
            {p.nextCta}
          </WhatsAppButton>
        </li>
      </ul>

      {/* Testimonios: aparecen automáticamente cuando agregues alguno en projects.testimonials */}
      {p.testimonials.length > 0 && (
        <div className="mt-20">
          <h3 className="display text-4xl text-ink sm:text-5xl">{p.testimonialsTitle}</h3>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {p.testimonials.map((t) => (
              <li key={t.name} data-reveal className="rounded-3xl elev border border-line bg-card p-7">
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
