import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

/* Logos en un solo color (lucide ya no incluye logos de marcas) */
const iconProps = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false, className: "h-5.5 w-5.5" } as const;

const InstagramIcon = (
  <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.9">
    <rect x="3" y="3" width="18" height="18" rx="5.4" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = (
  <svg {...iconProps} fill="currentColor">
    <path d="M14 8.2V6.6c0-.8.5-1 .9-1h2.3V2.1L14 2.1c-3.5 0-4.3 2.6-4.3 4.3v1.8H7.2V12h2.5v10H14V12h2.9l.5-3.8H14z" />
  </svg>
);

const MailIcon = (
  <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="m3.5 7 7.2 5.3a2.2 2.2 0 0 0 2.6 0L20.5 7" />
  </svg>
);

type Channel = { name: string; handle: string; href: string; icon: React.ReactNode };

/** Canales de contacto. Los que no tienen dirección se muestran sin enlace. */
function channels(d: Dictionary): Channel[] {
  return [
    {
      name: "WhatsApp",
      handle: site.phoneDisplay,
      href: whatsappLink(d.cta.defaultMessage),
      icon: <WhatsAppIcon className="h-5.5 w-5.5" />,
    },
    { name: "Instagram", handle: site.handles.instagram, href: site.social.instagram, icon: InstagramIcon },
    { name: "Facebook", handle: site.handles.facebook, href: site.social.facebook, icon: FacebookIcon },
    { name: d.contact.emailLabel, handle: site.email, href: `mailto:${site.email}`, icon: MailIcon },
  ];
}

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Panel de canales para la sección Contacto. */
export function ChannelList({ d }: { d: Dictionary }) {
  return (
    <ul className="channels" aria-label={d.contact.channelsLabel}>
      {channels(d).map((c) => {
        const content = (
          <>
            <span className="channel-icon">{c.icon}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-muted">{c.name}</span>
              <span className="block text-[0.9375rem] font-bold wrap-anywhere text-ink min-[400px]:text-base sm:text-lg">{c.handle}</span>
            </span>
            {c.href && <ArrowUpRight aria-hidden className="channel-arrow hidden h-5 w-5 shrink-0 min-[360px]:block" />}
          </>
        );
        return (
          <li key={c.name}>
            {c.href ? (
              <a href={c.href} {...external(c.href)} className="channel">
                {content}
              </a>
            ) : (
              <div className="channel">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Fila de íconos para el pie de página: solo canales con enlace. */
export function ChannelIcons({ d }: { d: Dictionary }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-3">
      {channels(d)
        .filter((c) => c.href)
        .map((c) => (
          <li key={c.name}>
            <a
              href={c.href}
              {...external(c.href)}
              aria-label={`${c.name}: ${c.handle}`}
              title={c.name}
              className="channel-icon channel-icon-link"
            >
              {c.icon}
            </a>
          </li>
        ))}
    </ul>
  );
}
