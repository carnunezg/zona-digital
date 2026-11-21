import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Anton, DM_Sans } from "next/font/google";
import { getDictionary, hasLocale, localePath, locales } from "@/i18n/config";
import { site } from "@/lib/site";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#0B1530",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: d.meta.title,
    description: d.meta.description,
    applicationName: site.name,
    authors: [{ name: site.owner }],
    keywords:
      lang === "es"
        ? [
            "páginas web Concepción",
            "páginas web San Pedro de la Paz",
            "sistema de reservas",
            "desarrollo web Concepción",
            "agenda online barbería",
            "diseño web Talcahuano",
          ]
        : ["web design Concepción Chile", "booking system", "web development Chile"],
    alternates: {
      canonical: localePath(lang),
      languages: { "es-CL": "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_CL" : "en_US",
      url: localePath(lang),
      siteName: site.name,
      title: d.meta.title,
      description: d.meta.description,
      images: [{ url: "/og.png", width: 1600, height: 600, alt: d.meta.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.meta.title,
      description: d.meta.description,
      images: ["/og.png"],
    },
  };
}

// Antes de pintar: aplica el tema guardado (predeterminado oscuro, como la marca) y activa las
// animaciones de aparición. Si los efectos no cargan en 3,5 s, se desactivan para no ocultar contenido.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.setAttribute("data-theme",t)}catch(e){}d.setAttribute("data-anim","");setTimeout(function(){if(!window.__zdMotion)d.removeAttribute("data-anim")},3500)})()`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang === "es" ? "es-CL" : "en"}
      data-theme="dark"
      suppressHydrationWarning
      className={`${anton.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
