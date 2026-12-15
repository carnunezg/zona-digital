import { MapPin, Phone } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { site } from "@/lib/site";
import { ChannelList } from "./Channels";
import { ContactForm } from "./ContactForm";
import { WhatsAppButton } from "./WhatsAppButton";
import { DecoCircle, Section } from "./ui";

export function Contact({ d }: { d: Dictionary }) {
  const c = d.contact;
  return (
    <Section id="contacto" labelledBy="contact-title">
      <DecoCircle className="-top-1/4 -left-1/3 w-[70%]" />
      <div className="relative grid gap-12 lg:grid-cols-2">
        <div data-reveal="left" className="min-w-0">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id="contact-title" className="display mt-3 text-5xl text-ink sm:text-6xl lg:text-7xl">
            {c.title}
          </h2>
          <p className="mt-5 text-lg text-muted">{c.text}</p>

          <WhatsAppButton
            message={c.waMessage}
            size="lg"
            loop
            className="mt-8 w-full justify-between rounded-2xl px-5 py-6 sm:px-7 sm:text-xl"
          >
            <span className="display min-w-0 flex-1 text-left text-xl min-[360px]:text-2xl">{c.bigCta}</span>
            <span className="hidden font-bold sm:inline">{site.phoneDisplay}</span>
          </WhatsAppButton>

          <ChannelList d={d} />

          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="flex gap-3">
              <Phone aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <dt className="font-bold text-ink">{c.callLabel}</dt>
                <dd>
                  <a href={`tel:${site.phoneE164}`} className="inline-flex min-h-9 items-center text-muted hover:text-accent">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <dt className="font-bold text-ink">{c.areaTitle}</dt>
                <dd className="text-muted">{c.area}</dd>
              </div>
            </div>
          </dl>
        </div>
        <div data-reveal="right" style={{ "--d": "150ms" } as React.CSSProperties}>
          <ContactForm t={c.form} />
        </div>
      </div>
    </Section>
  );
}
