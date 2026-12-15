import type { Dictionary } from "@/i18n/es";
import { site, whatsappLink } from "@/lib/site";
import { ChannelIcons } from "./Channels";
import { Logo } from "./Logo";

export function Footer({ d }: { d: Dictionary }) {
  const f = d.footer;

  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo tagline={d.brand.tagline} />
          <p className="mt-5 max-w-md text-muted">{f.text}</p>
          <ChannelIcons d={d} />
        </div>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="text-sm font-bold tracking-[0.2em] text-muted uppercase">
            {f.navTitle}
          </h2>
          <ul className="mt-3">
            {[...d.nav, ...d.navMore].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-9 items-center text-ink hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold tracking-[0.2em] text-muted uppercase">{f.contactTitle}</h2>
          <p className="mt-4 flex flex-col items-start">
            <a
              href={whatsappLink(d.cta.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center font-bold text-ink hover:text-accent"
            >
              WhatsApp {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-9 items-center break-all text-ink hover:text-accent">
              {site.email}
            </a>
          </p>
          <h2 className="mt-6 text-sm font-bold tracking-[0.2em] text-muted uppercase">{f.areaTitle}</h2>
          <p className="mt-3 text-ink">{f.area}</p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl py-6 pr-24 pl-4 text-sm text-muted sm:pr-28 sm:pl-6">
          © {site.year} {site.name} · {site.owner}. {f.rights}
        </p>
      </div>
    </footer>
  );
}
