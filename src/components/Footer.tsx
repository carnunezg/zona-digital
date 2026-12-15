import type { Dictionary } from "@/i18n/es";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

/* Íconos de redes (lucide ya no incluye logos de marcas) */
const socialIcons = {
  instagram: (
    <path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.2-9.6a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" />
  ),
  facebook: (
    <path d="M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0022 12z" />
  ),
  linkedin: (
    <path d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6zM8 19H5V9.5h3V19zM6.5 8.2a1.7 1.7 0 110-3.5 1.7 1.7 0 010 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.9v1.3c.4-.8 1.4-1.5 2.9-1.5 3 0 3.6 2 3.6 4.6V19z" />
  ),
};

const socialNames = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn" };

export function Footer({ d }: { d: Dictionary }) {
  const f = d.footer;
  const socials = (Object.keys(site.social) as (keyof typeof site.social)[]).filter((k) => site.social[k]);

  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo tagline={d.brand.tagline} />
          <p className="mt-5 max-w-md text-muted">{f.text}</p>
          {socials.length > 0 && (
            <ul className="mt-5 flex gap-3">
              {socials.map((k) => (
                <li key={k}>
                  <a
                    href={site.social[k]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialNames[k]}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-ink hover:text-accent"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                      {socialIcons[k]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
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
          <p className="mt-4">
            <a
              href={whatsappLink(d.cta.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center font-bold text-ink hover:text-accent"
            >
              WhatsApp {site.phoneDisplay}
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
