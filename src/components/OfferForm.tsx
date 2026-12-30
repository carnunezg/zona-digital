"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CircleCheck, LoaderCircle, Minus, Plus, Send } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import type { Locale } from "@/i18n/locales";
import { isValidContact } from "@/lib/contact";
import { OFFER_MAX, OFFER_MIN, OFFER_START, OFFER_STEP, isValidOffer, money, parseAmount } from "@/lib/offer";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

type T = Dictionary["offer"]["form"];
type Status = "idle" | "sending" | "success" | "error";
type Field = "amount" | "name" | "contact";
type Errors = Partial<Record<Field, string>>;

const TIMEOUT_MS = 15_000;
const fill = (text: string, values: Record<string, string>) => text.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? "");

export function OfferForm({ t, lang }: { t: T; lang: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [amount, setAmount] = useState<number>(OFFER_START);
  const [amountText, setAmountText] = useState(() => money(OFFER_START, lang));
  const [sent, setSent] = useState(0);
  const [waText, setWaText] = useState("");
  const successRef = useRef<HTMLDivElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  // Al reescribir el monto con puntos, el cursor vuelve a quedar con los mismos dígitos a su derecha
  const caret = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = amountRef.current;
    if (!el || caret.current === null) return;
    let right = caret.current;
    let pos = el.value.length;
    while (pos > 0 && right > 0) {
      if (/\d/.test(el.value[pos - 1])) right--;
      pos--;
    }
    while (pos > 0 && !/\d/.test(el.value[pos - 1]) && pos > 1) pos--;
    el.setSelectionRange(pos, pos);
    caret.current = null;
  }, [amountText]);

  const fmt = (n: number) => money(n, lang);
  const min = fmt(OFFER_MIN);
  const step = fmt(OFFER_STEP);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function checkAmount(n: number) {
    if (Number.isNaN(n) || n > OFFER_MAX) return t.errors.amountMax;
    if (n < OFFER_MIN) return fill(t.errors.amountMin, { min });
    return undefined;
  }

  function check(field: Field, value: string) {
    if (field === "amount") return checkAmount(parseAmount(value));
    if (!value.trim()) return t.errors[field];
    if (field === "contact" && !isValidContact(value)) return t.errors.contactInvalid;
    return undefined;
  }

  function setValue(n: number) {
    setAmount(n);
    setAmountText(Number.isNaN(n) ? "" : fmt(n));
    if (errors.amount) setErrors({ ...errors, amount: checkAmount(n) });
  }

  // Botones + y −: siempre dejan un monto válido, en múltiplos del salto
  function nudge(dir: 1 | -1) {
    const base = Number.isNaN(amount) ? OFFER_START : amount;
    const next =
      dir > 0
        ? Math.floor(base / OFFER_STEP) * OFFER_STEP + OFFER_STEP
        : Math.ceil(base / OFFER_STEP) * OFFER_STEP - OFFER_STEP;
    setValue(Math.min(OFFER_MAX, Math.max(OFFER_MIN, next)));
  }

  function recheck(e: React.FormEvent<HTMLFormElement>) {
    const el = e.target as HTMLInputElement;
    const field = el.name as Field;
    if (field !== "amount" && errors[field]) setErrors({ ...errors, [field]: check(field, el.value) });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const found: Errors = {};
    for (const field of ["amount", "name", "contact"] as const) {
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

    const offer = parseAmount(data.amount);
    if (!isValidOffer(offer)) return;
    setSent(offer);
    setWaText(
      [
        t.waIntro,
        `${t.project} ${data.project}`,
        `${t.waAmount}: ${fmt(offer)}`,
        t.waPay,
        `${t.name}: ${data.name}`,
        `${t.contact}: ${data.contact}`,
        data.message ? `\n${data.message}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );

    setStatus("sending");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          contact: data.contact,
          interest: `Propuesta: ${data.project}`,
          offer,
          message: data.message,
          website: data.website,
        }),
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
        <p className="mt-2 text-lg text-muted">{fill(t.success, { amount: fmt(sent) })}</p>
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
    "aria-describedby":
      [field === "amount" ? "o-amount-hint" : "", errors[field] ? `o-error-${field}` : ""].filter(Boolean).join(" ") ||
      undefined,
  });
  const errorText = (field: Field) =>
    errors[field] && (
      <p id={`o-error-${field}`} className="mt-1.5 text-sm font-semibold text-danger">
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
  const stepBtn =
    "inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-line-strong bg-bg text-ink transition hover:border-accent hover:text-accent active:scale-95";

  return (
    <form
      onSubmit={onSubmit}
      onInput={recheck}
      noValidate
      aria-busy={sending}
      aria-labelledby="offer-form-title"
      className="relative rounded-3xl elev border border-line bg-card p-5 text-ink sm:p-8"
    >
      <h3 id="offer-form-title" className="text-2xl font-bold">
        {t.title}
      </h3>
      <p className="mt-1 text-[0.9375rem] text-muted">{t.requiredHint}</p>

      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className={label}>{t.project}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {t.projects.map((p, i) => (
            <label
              key={p}
              className={`relative flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-line-strong px-3 text-center text-[0.9375rem] leading-tight transition-colors hover:border-accent has-checked:border-brand has-checked:bg-brand/15 has-checked:font-bold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                i === t.projects.length - 1 && t.projects.length % 2 ? "col-span-2" : ""
              }`}
            >
              <input
                type="radio"
                name="project"
                value={p}
                defaultChecked={i === t.defaultProject}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {p}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="o-amount" className={label}>
          {t.amount}
          {star}
        </label>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label={fill(t.less, { step })}
            aria-controls="o-amount"
            className={stepBtn}
          >
            <Minus aria-hidden className="h-5 w-5" />
          </button>
          <input
            id="o-amount"
            name="amount"
            inputMode="numeric"
            autoComplete="off"
            maxLength={16}
            value={amountText}
            ref={amountRef}
            onChange={(e) => {
              const el = e.target;
              const after = el.value.slice(el.selectionStart ?? el.value.length);
              caret.current = after.replace(/\D/g, "").length;
              const n = parseAmount(el.value);
              setAmount(n);
              setAmountText(Number.isNaN(n) ? "" : fmt(n));
              if (errors.amount) setErrors({ ...errors, amount: checkAmount(n) });
            }}
            className="field !mt-0 text-center text-2xl font-bold tabular-nums"
            {...invalid("amount")}
          />
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label={fill(t.more, { step })}
            aria-controls="o-amount"
            className={stepBtn}
          >
            <Plus aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <p id="o-amount-hint" className="mt-1.5 text-sm text-muted">
          {fill(t.amountHint, { min })}
        </p>
        {errorText("amount")}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="o-name" className={label}>
            {t.name}
            {star}
          </label>
          <input
            id="o-name"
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
          <label htmlFor="o-contact" className={label}>
            {t.contact}
            {star}
          </label>
          <input id="o-contact" name="contact" required maxLength={150} className="field" {...invalid("contact")} />
          {errorText("contact")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="o-message" className={label}>
            {t.message}
          </label>
          <textarea
            id="o-message"
            name="message"
            rows={3}
            maxLength={2000}
            placeholder={t.messagePlaceholder}
            className="field resize-y"
          />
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
        className="shine mt-5 inline-flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-7 font-bold text-on-brand transition hover:-translate-y-0.5 active:translate-y-0 aria-disabled:cursor-progress aria-disabled:opacity-60 sm:w-auto"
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
