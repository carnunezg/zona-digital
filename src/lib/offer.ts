// Reglas de "Propón tu precio", compartidas por el formulario y la API.

export const OFFER_MIN = 150_000;
export const OFFER_MAX = 99_000_000;
export const OFFER_STEP = 10_000;
export const OFFER_START = 180_000; // monto que aparece al abrir el formulario

/** "$180.000" (es) o "$180,000" (en). */
export function money(n: number, lang: "es" | "en" = "es") {
  return "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "es" ? "." : ",");
}

/** Lee un monto escrito a mano ("$180.000", "180000", "180,000"): solo cuenta los dígitos. */
export function parseAmount(value: unknown) {
  if (typeof value === "number") return Number.isFinite(value) ? Math.round(value) : NaN;
  if (typeof value !== "string") return NaN;
  const digits = value.replace(/\D/g, "").slice(0, 12);
  return digits ? Number(digits) : NaN;
}

export function isValidOffer(n: number) {
  return Number.isInteger(n) && n >= OFFER_MIN && n <= OFFER_MAX;
}
