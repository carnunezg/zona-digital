// Datos generales del negocio. Edita aquí y se actualiza en todo el sitio.

export const site = {
  name: "Zona Digital",
  owner: "Carlos Núñez Gómez",
  phoneDisplay: "+56 9 5604 6526",
  phoneE164: "+56956046526",
  whatsappNumber: "56956046526",
  // Dirección pública del sitio. En Vercel se usa la URL de producción automáticamente
  // si no defines NEXT_PUBLIC_SITE_URL (recomendado definirla cuando tengas dominio .cl).
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "zonadigitalcn@gmail.com",
  // Nombre visible de cada red.
  handles: {
    instagram: "@zonadigitalcn",
    facebook: "Zona Digital",
  },
  // Dirección completa de cada red. Con "" se muestra el nombre, pero sin enlace.
  social: {
    instagram: "https://www.instagram.com/zonadigitalcn/",
    facebook: "", // pendiente: pegar aquí el enlace de la página
  },
  // Foto para "Sobre mí": pon el archivo en /public (ej. "/carlos.jpg"). null = espacio reservado.
  photo: "/carlos.jpg" as string | null,
  // Código de Google Search Console (etiqueta HTML). Es público: solo prueba que la página es tuya.
  googleVerification: "jEnwVClWKXSSjmPJT0k4r3K3Ws-fRX0wugoda97HmHs",
  year: 2026,
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
