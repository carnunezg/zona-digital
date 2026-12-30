"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { isValidContact } from "@/lib/contact";
import { whatsappLink } from "@/lib/site";
import type { Dictionary } from "@/i18n/es";
import { WhatsAppIcon } from "./WhatsAppIcon";

type T = Dictionary["contact"]["form"];
type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "contact" | "message";
type Errors = Partial<Record<Field, string>>;

const TIMEOUT_MS = 15_000;

export function ContactForm({ t }: { t: T }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [waText, setWaText] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  // Al enviar, el formulario desaparece: lleva el foco al resultado
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function check(field: Field, value: string) {
    if (!value.trim()) return t.errors[field];
    if (field === "contact" && !isValidContact(value)) return t.errors.contactInvalid;
    return undefined;
  }

  // Un campo ya marcado se vuelve a revisar mientras se corrige
  function recheck(e: React.FormEvent<HTMLFormElement>) {
    const el = e.target as HTMLInputElement;
    const field = el.name as Field;
    if (errors[field]) setErrors({ ...errors, [field]: check(field, el.value) });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const found: Errors = {};
    for (const field of ["name", "contact", "message"] as const) {
      const error = check(field, data[field] ?? "");
      if (error) found[field] = error;
    }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setStatus("idle");
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    // Mensaje equivalente para WhatsApp, por si el envío falla
    const details = [
      `${t.name}: ${data.name}`,
      `${t.contact}: ${data.contact}`,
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
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="enter rounded-3xl elev border border-line bg-card p-6 text-ink outline-none sm:p-8"
      >
        <CircleCheck aria-hidden className="h-10 w-10 text-accent" />
        <p className="mt-4 text-2xl font-bold">{t.successTitle}</p>
        <p className="mt-2 text-lg text-muted">{t.success}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-line bg-bg px-5 font-bold transition hover:border-accent hover:text-accent"
        >
          {t.another}
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const hasErrors = Object.values(errors).some(Boolean);
  const invalid = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `error-${field}` : undefined,
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`error-${field}`} className="mt-1.5 text-sm font-semibold text-danger">
        {errors[field]}
      </p>
    );
  const label = "block text-[0.9375rem] font-bold";
  const star = (
    <span aria-hidden className="text-danger">
      {" "}
      *
    </span>
  );

  return (
    <form
      onSubmit={onSubmit}
      onInput={recheck}
      noValidate
      aria-busy={sending}
      aria-labelledby="form-title"
      className="relative rounded-3xl elev border border-line bg-card p-5 text-ink sm:p-8"
    >
      <h3 id="form-title" className="text-2xl font-bold">
        {t.title}
      </h3>
      <p className="mt-1 text-[0.9375rem] text-muted">{t.requiredHint}</p>

      {/* Campo trampa para bots, oculto a personas y lectores de pantalla */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={label}>
            {t.name}
            {star}
          </label>
          <input
            id="f-name"
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            className="field"
            {...invalid("name")}
          />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="f-contact" className={label}>
            {t.contact}
            {star}
          </label>
          <input id="f-contact" name="contact" required maxLength={150} className="field" {...invalid("contact")} />
          {errorText("contact")}
        </div>
        <div>
          <label htmlFor="f-business" className={label}>
            {t.business}
          </label>
          <input
            id="f-business"
            name="business"
            autoComplete="organization"
            maxLength={150}
            placeholder={t.businessPlaceholder}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="f-interest" className={label}>
            {t.interest}
          </label>
          <div className="relative">
            <select
              id="f-interest"
              name="interest"
              defaultValue={t.interestOptions[t.interestOptions.length - 1]}
              className="field"
            >
              {t.interestOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-3.5 right-3.5 h-5 w-5 text-muted" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className={label}>
            {t.message}
            {star}
          </label>
          <textarea
            id="f-message"
            name="message"
            required
            rows={4}
            maxLength={2000}
            placeholder={t.messagePlaceholder}
            className="field resize-y"
            {...invalid("message")}
          />
          {errorText("message")}
        </div>
      </div>

      <div aria-live="polite">
        {hasErrors && <p className="mt-5 font-semibold text-danger">{t.required}</p>}
        {status === "error" && (
          <div className="mt-5 border-t border-line pt-5">
            <p className="font-semibold">{t.error}</p>
            <a
              href={whatsappLink(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 font-bold text-on-brand transition hover:brightness-110 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              {t.errorCta}
            </a>
          </div>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={sending}
        className="mt-5 inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-7 font-bold text-bg transition hover:-translate-y-0.5 hover:opacity-90 active:translate-y-0 aria-disabled:cursor-progress aria-disabled:opacity-60 sm:w-auto"
      >
        {sending ? (
          <LoaderCircle aria-hidden className="h-4.5 w-4.5 animate-spin" />
        ) : (
          <Send aria-hidden className="h-4.5 w-4.5" />
        )}
        {sending ? t.sending : t.submit}
      </button>
    </form>
  );
}
