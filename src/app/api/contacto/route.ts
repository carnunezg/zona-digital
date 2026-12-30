// Recibe el formulario de contacto y lo envía por correo usando Resend (https://resend.com).
// Variables de entorno (configúralas en Vercel → Settings → Environment Variables):
//   RESEND_API_KEY      clave de API de Resend (nunca en el código)
//   CONTACT_TO_EMAIL    correo donde quieres recibir los mensajes
//   CONTACT_FROM_EMAIL  remitente verificado en Resend (opcional)
// Si no están configuradas, responde 503 y el sitio ofrece enviar el mensaje por WhatsApp.
//
// También recibe "Propón tu precio": si viene `offer` (monto en pesos), el mensaje es opcional
// y el monto debe estar entre OFFER_MIN y OFFER_MAX.

import { isEmail, isValidContact } from "@/lib/contact";
import { OFFER_MIN, isValidOffer, money, parseAmount } from "@/lib/offer";

const MAX = { name: 100, contact: 150, business: 150, interest: 60, message: 2000 };

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const json: unknown = await request.json();
    if (!json || typeof json !== "object") throw new Error("invalid");
    body = json as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Campo trampa para bots: si viene con contenido, fingimos éxito y no enviamos nada.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, MAX.name);
  const contact = clean(body.contact, MAX.contact);
  const business = clean(body.business, MAX.business);
  const interest = clean(body.interest, MAX.interest);
  const message = clean(body.message, MAX.message);
  const isOffer = body.offer !== undefined && body.offer !== "";
  const offer = isOffer ? parseAmount(body.offer) : NaN;

  if (!name || !contact || (!message && !isOffer)) {
    return Response.json({ ok: false, error: "missing" }, { status: 400 });
  }

  if (!isValidContact(contact)) {
    return Response.json({ ok: false, error: "invalid_contact" }, { status: 400 });
  }

  if (isOffer && !isValidOffer(offer)) {
    return Response.json({ ok: false, error: "invalid_offer", min: OFFER_MIN }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Zona Digital <onboarding@resend.dev>";
  const replyTo = isEmail(contact) ? contact : undefined;
  const text = [
    ...(isOffer ? [`PROPUESTA DE PRECIO: ${money(offer)}`, "Pago: 50% al comenzar y 50% al aprobar", ""] : []),
    `Nombre: ${name}`,
    `Contacto: ${contact}`,
    `Negocio: ${business || "-"}`,
    `Interés: ${interest || "-"}`,
    "",
    message || "(sin mensaje)",
  ].join("\n");
  const who = name.replace(/\s+/g, " ");
  const subject = isOffer ? `Propuesta de precio ${money(offer)}: ${who}` : `Nuevo contacto web: ${who}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("Resend request failed", err);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
