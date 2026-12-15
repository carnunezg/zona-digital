"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import type { Locale } from "@/i18n/locales";

type T = Dictionary["hero"]["demo"];
type Booking = { service: number; isNew?: boolean };

const hours = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];
const initial: Record<string, Booking> = { "10:00": { service: 0 }, "15:00": { service: 2 } };
// Días anteriores del gráfico (datos de ejemplo); la última barra es hoy y crece con cada reserva
const week = [38000, 52000, 44000, 66000, 58000];
const chartMax = 100000;

/**
 * Demostración interactiva de la portada: el visitante reserva desde el celular y ve la
 * hora entrar en el sistema del negocio. Vive solo en esta página: no envía ni guarda datos.
 */
export function BookingDemo({ t, lang }: { t: T; lang: Locale }) {
  const [bookings, setBookings] = useState(initial);
  const [service, setService] = useState(0);
  const [time, setTime] = useState("13:00");
  const [done, setDone] = useState<string | null>(null);

  const money = (n: number) => "$" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "es" ? "." : ",");
  const free = hours.filter((h) => !bookings[h]);
  const total = Object.values(bookings).reduce((sum, b) => sum + t.services[b.service].price, 0);

  function onAction() {
    if (!done) {
      setBookings({ ...bookings, [time]: { service, isNew: true } });
      setDone(time);
      return;
    }
    if (free.length === 0) {
      setBookings(initial);
      setTime("13:00");
    } else {
      setTime(free[0]);
    }
    setDone(null);
  }

  return (
    <section aria-label={t.label} className="relative">
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-0">
        {/* Celular: lo que ve el cliente */}
        <div className="relative z-10 w-full max-w-[21rem] shrink-0 lg:order-2 lg:-ml-10">
          <div className="mock-phone rounded-[2.5rem] border-[10px] border-card-2 bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] light:border-navy">
            <div className="paper rounded-[1.9rem] px-5 pt-4 pb-5">
              <div aria-hidden className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" />
              <h2 className="text-xl font-bold">{t.clientTitle}</h2>
              <p className="text-sm text-muted">{t.example}</p>

              <fieldset disabled={!!done} className="mt-4 transition-opacity disabled:opacity-60">
                <legend className="text-sm font-bold">{t.service}</legend>
                <div className="mt-2 space-y-1.5">
                  {t.services.map((s, i) => (
                    <label
                      key={s.name}
                      className="relative flex min-h-11 cursor-pointer items-center justify-between rounded-xl border border-line px-3.5 text-[0.9375rem] transition-colors hover:border-line-strong has-checked:border-brand has-checked:bg-brand/15 has-checked:font-bold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                    >
                      <input
                        type="radio"
                        name="demo-service"
                        checked={service === i}
                        onChange={() => setService(i)}
                        className="absolute inset-0 cursor-pointer opacity-0"
                      />
                      <span>{s.name}</span>
                      <span className="tabular-nums">{money(s.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset disabled={!!done} className="mt-4 transition-opacity disabled:opacity-60">
                <legend className="text-sm font-bold">{t.time}</legend>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {hours.map((h) => {
                    const taken = !!bookings[h];
                    return (
                      <label
                        key={h}
                        className={`relative flex min-h-11 items-center justify-center rounded-xl border text-[0.9375rem] tabular-nums transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                          taken
                            ? "cursor-not-allowed border-transparent bg-bg-2 text-muted line-through"
                            : "cursor-pointer border-line font-bold hover:border-line-strong has-checked:border-ink has-checked:bg-ink has-checked:text-white"
                        }`}
                      >
                        <input
                          type="radio"
                          name="demo-time"
                          value={h}
                          disabled={taken}
                          checked={time === h && !taken}
                          onChange={() => setTime(h)}
                          className="absolute inset-0 cursor-[inherit] opacity-0"
                        />
                        {h}
                        {taken && <span className="sr-only"> ({t.taken})</span>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <button
                type="button"
                onClick={onAction}
                className={`mt-4 flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl font-bold transition active:scale-[0.98] ${
                  done ? "border border-line-strong hover:border-ink" : "shine shine-loop bg-brand text-navy"
                }`}
              >
                {!done ? `${t.book} ${time}` : free.length === 0 ? t.restart : t.again}
              </button>
              <p role="status" className="mt-3 min-h-10 text-center text-sm text-muted">
                {done ? (
                  <>
                    <strong className="text-ink">
                      {t.done} {done}.
                    </strong>{" "}
                    {free.length === 0 ? `${t.full}.` : t.doneText}
                  </>
                ) : (
                  t.hint
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Computador: lo que ve el negocio */}
        <div className="w-full min-w-0 lg:order-1 lg:flex-1">
          <div className="mock-enter relative">
            {done && (
              <div
                key={done}
                aria-hidden
                className="mock-toast paper absolute -top-6 right-4 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] lg:right-16"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-navy">
                  <Check className="h-5 w-5" strokeWidth={3} />
                </span>
                <span className="leading-tight">
                  <b className="block text-[0.9375rem]">{t.toast}</b>
                  <span className="text-sm text-muted">
                    {done} · {t.services[bookings[done]?.service ?? 0].name}
                  </span>
                </span>
              </div>
            )}
            <div className="overflow-hidden rounded-3xl border-[8px] border-card-2 bg-card-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] light:border-navy light:bg-navy">
              <div className="flex overflow-hidden rounded-2xl">
                {/* Menú del sistema (ilustración) */}
                <div aria-hidden className="hidden w-40 shrink-0 bg-[#13214A] p-4 text-sm text-[#A9B3CC] sm:block">
                  <div className="mb-5 flex items-center gap-2 font-bold text-cream">
                    <span className="h-6 w-6 rounded-md bg-brand" />
                    {t.business}
                  </div>
                  {t.menu.map((item, i) => (
                    <div
                      key={item}
                      className={`rounded-lg px-3 py-2 ${i === 0 ? "mb-1 bg-brand font-bold text-navy" : ""}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="paper min-w-0 flex-1 p-4 sm:p-6 lg:pr-16">
                  <h2 className="text-xl font-bold">{t.businessTitle}</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-[1fr_1fr_1.4fr]">
                    <dl className="rounded-xl bg-bg-2 px-4 py-3">
                      <dt className="text-sm text-muted">{t.count}</dt>
                      <dd className="text-2xl font-bold tabular-nums">{hours.length - free.length}</dd>
                    </dl>
                    <dl className="rounded-xl bg-bg-2 px-4 py-3">
                      <dt className="text-sm text-muted">{t.total}</dt>
                      <dd className="text-2xl font-bold tabular-nums">{money(total)}</dd>
                    </dl>
                    <div aria-hidden className="hidden flex-col xl:flex">
                      <span className="text-sm text-muted">{t.week}</span>
                      <div className="mt-1 flex min-h-11 flex-1 items-end gap-1.5">
                        {[...week, total].map((v, i) => (
                          <div
                            key={i}
                            style={{ height: `${Math.min(100, (v / chartMax) * 100)}%`, "--i": i } as React.CSSProperties}
                            className={`mock-bar flex-1 rounded-t-md transition-[height] duration-700 ${
                              i === week.length ? "bg-brand" : "bg-[#DCE1EE]"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <h3 className="mt-5 font-bold">{t.today}</h3>
                  <ul className="mt-2 rounded-xl border border-line px-3">
                    {hours.map((h) => {
                      const b = bookings[h];
                      return (
                        <li
                          key={h}
                          className="grid min-h-11 grid-cols-[3.5rem_1fr] items-center border-b border-line text-[0.9375rem] last:border-0"
                        >
                          <span className="font-bold tabular-nums">{h}</span>
                          {b ? (
                            <span
                              className={`flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 font-semibold ${
                                b.isNew ? "slot-in bg-brand text-navy" : "bg-bg-2"
                              }`}
                            >
                              {t.services[b.service].name}
                              {b.isNew && <span className="text-sm font-bold">{t.isNew}</span>}
                            </span>
                          ) : (
                            <span className="px-3 text-muted">{t.free}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
