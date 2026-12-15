// Validación compartida por el formulario (navegador) y la API (servidor).

export function isEmail(value: string) {
  return /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(value.trim());
}

/** Un correo, o un teléfono con al menos 8 números. */
export function isValidContact(value: string) {
  if (value.includes("@")) return isEmail(value);
  return value.replace(/\D/g, "").length >= 8;
}
