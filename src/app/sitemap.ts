import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { "es-CL": `${site.url}/`, en: `${site.url}/en` };
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${site.url}/en`, changeFrequency: "monthly", priority: 0.6, alternates: { languages } },
  ];
}
