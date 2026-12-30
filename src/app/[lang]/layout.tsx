import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Anton, DM_Sans } from "next/font/google";
import { getDictionary, hasLocale, localePath, locales } from "@/i18n/config";
import { site } from "@/lib/site";
import { themeColors, themeScript } from "@/lib/theme";
import "../globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: themeColors.dark,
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
    verification: { google: site.googleVerification },
    authors: [{ name: site.owner }],
    keywords:
      lang === "es"
        ? [
            "páginas web Concepción",
            "sistema de reservas",
            "desarrollo web Concepción",
            "agenda online barbería",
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
        <script dangerouslySetInnerHTML={{ __html: themeScript({ anim: true }) }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
