import { notFound } from "next/navigation";
import { getDictionary, hasLocale, localePath } from "@/i18n/config";
import { site } from "@/lib/site";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Plans } from "@/components/Plans";
import { Maintenance } from "@/components/Maintenance";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Marquee } from "@/components/Marquee";
import { MotionEffects } from "@/components/MotionEffects";
import { Offer } from "@/components/Offer";
import { Intro } from "@/components/Intro";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);

  // Datos estructurados para SEO local (Google)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: d.meta.description,
    url: new URL(localePath(lang), site.url).toString(),
    image: new URL("/og.png", site.url).toString(),
    logo: new URL("/apple-icon.png", site.url).toString(),
    telephone: site.phoneE164,
    email: site.email,
    founder: {
      "@type": "Person",
      name: site.owner,
      jobTitle: "Ingeniero en Sistemas",
      ...(site.photo ? { image: new URL(site.photo, site.url).toString() } : {}),
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Concepción",
      addressRegion: "Biobío",
      addressCountry: "CL",
    },
    areaServed: [
      { "@type": "City", name: "Concepción" },
      { "@type": "Country", name: "Chile" },
    ],
    priceRange: "$$",
    sameAs: Object.values(site.social).filter(Boolean),
    makesOffer: d.plans.items.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.description,
      ...(p.price.startsWith("$")
        ? { price: p.price.replace(/[^\d]/g, ""), priceCurrency: "CLP" }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#contenido"
        className="sr-only z-50 rounded-lg bg-brand px-4 py-2 font-bold text-on-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {d.a11y.skip}
      </a>
      <Intro tagline={d.brand.tagline} />
      <Header
        lang={lang}
        nav={d.nav}
        navMore={d.navMore}
        tagline={d.brand.tagline}
        cta={d.cta.whatsapp}
        ctaShort={d.cta.whatsappShort}
        waMessage={d.cta.defaultMessage}
        a11y={d.a11y}
      />
      <main id="contenido">
        <Hero d={d} lang={lang} />
        <Marquee items={d.marquee} />
        <BeforeAfter d={d} />
        <Plans d={d} />
        <Offer d={d} lang={lang} />
        <Maintenance d={d} />
        <Projects d={d} />
        <Process d={d} />
        <About d={d} />
        <Faq d={d} />
        <Contact d={d} />
      </main>
      <Footer d={d} />
      <FloatingWhatsApp label={d.a11y.floatingWa} message={d.cta.defaultMessage} />
      <div aria-hidden className="scroll-progress" />
      <MotionEffects />
    </>
  );
}
