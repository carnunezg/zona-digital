import { es } from "./es";
import { en } from "./en";
import type { Locale } from "./locales";

export * from "./locales";

const dictionaries = { es, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
