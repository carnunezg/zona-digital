"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import type { Dictionary } from "@/i18n/es";

type T = Dictionary["contact"]["form"];
type Status = "idle" | "sending" | "success" | "error" | "invalid";

const field =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";

export function ContactForm({ t }: { t: T }) {
  const [status, setStatus] = useState<Status>("idle");
  const [waText, setWaText] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.name?.trim() || !data.contact?.trim() || !data.message?.trim()) {
      setStatus("invalid");
      return;
    }

    // Mensaje equivalente para WhatsApp, por si el envío falla
    const details = [
      `${t.name}: ${data.name}`,
      data.business ? `${t.business.replace(/\s*\(.*\)$/, "")}: ${data.business}` : "",
      data.interest ? `${t.interest} ${data.interest}` : "",
    ].filter(Boolean);
    setWaText(`${t.waIntro}\n${details.join("\n")}\n\n${data.message}`);

    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-3xl border border-line bg-card p-8">
        <CheckCircle2 aria-hidden className="h-10 w-10 text-accent" />
        <p className="text-xl font-bold text-ink">{t.success}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      <h3 className="text-2xl font-bold text-ink">{t.title}</h3>

      {/* Campo trampa para bots, oculto a personas y lectores de pantalla */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold text-ink">
          {t.name} <span className="text-accent">*</span>
          <input name="name" required autoComplete="name" maxLength={100} className={field} />
        </label>
        <label className="block text-sm font-bold text-ink">
          {t.contact} <span className="text-accent">*</span>
          <input name="contact" required maxLength={150} className={field} />
        </label>
        <label className="block text-sm font-bold text-ink">
          {t.business}
          <input
            name="business"
            autoComplete="organization"
            maxLength={150}
            placeholder={t.businessPlaceholder}
            className={field}
          />
        </label>
        <label className="block text-sm font-bold text-ink">
          {t.interest}
          <select name="interest" defaultValue={t.interestOptions[t.interestOptions.length - 1]} className={field}>
            {t.interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold text-ink sm:col-span-2">
          {t.message} <span className="text-accent">*</span>
          <textarea
            name="message"
            required
            rows={4}
            maxLength={2000}
            placeholder={t.messagePlaceholder}
            className={field}
          />
        </label>
      </div>

      <div aria-live="polite" className="mt-4 text-sm">
        {status === "invalid" && <p className="font-semibold text-ink">{t.required}</p>}
        {status === "error" && (
          <div className="rounded-xl border border-line bg-bg p-4">
            <p className="text-ink">{t.error}</p>
            <a
              href={whatsappLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-bold text-on-brand"
            >
              <MessageCircle aria-hidden className="h-4.5 w-4.5" />
              {t.errorCta}
            </a>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-ink px-6 py-3.5 font-bold text-bg transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        <Send aria-hidden className="h-4.5 w-4.5" />
        {status === "sending" ? t.sending : t.submit}
      </button>
    </form>
  );
}
