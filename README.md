# Zona Digital — sitio web

Next.js 16 (App Router) + Tailwind CSS 4. Español en `/`, inglés en `/en`. Modo oscuro (predeterminado) y claro.

## Comandos

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # compilación de producción
npm run lint
```

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos en español | `src/i18n/es.ts` |
| Textos en inglés (misma estructura) | `src/i18n/en.ts` |
| Teléfono, redes sociales, foto, URL | `src/lib/site.ts` |
| Colores (oscuro y claro) | `src/app/globals.css` |
| Logo SVG | `src/components/Logo.tsx`, `src/app/icon.svg` |
| Imagen para compartir (Open Graph) | `public/og.png` |

- **Foto "Sobre mí"**: copia la foto a `public/carlos.jpg` y en `src/lib/site.ts` cambia `photo: null` por `photo: "/carlos.jpg"`.
- **Redes sociales**: completa `social` en `src/lib/site.ts`; solo se muestran las que tengan URL.
- **Nuevo proyecto**: agrega un elemento en `projects.items` (en `es.ts` y `en.ts`).
- **Testimonios**: agrégalos en `projects.testimonials`; la sección aparece sola cuando hay al menos uno.

## Formulario de contacto

`src/app/api/contacto/route.ts` envía el mensaje por correo con [Resend](https://resend.com).
Configura `RESEND_API_KEY` y `CONTACT_TO_EMAIL` (ver `.env.example`). Sin ellas, el formulario
muestra un botón para enviar el mismo mensaje por WhatsApp.

## Publicar en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. En vercel.com → **Add New → Project** → importa el repositorio (detecta Next.js solo).
3. En **Settings → Environment Variables** agrega las variables de `.env.example`.
4. Cuando tengas dominio `.cl`, agrégalo en **Settings → Domains** y define `NEXT_PUBLIC_SITE_URL`.

> Ojo: el plan gratis **Hobby** de Vercel es solo para uso personal y no comercial.
> Para la web de un negocio corresponde el plan **Pro**.
