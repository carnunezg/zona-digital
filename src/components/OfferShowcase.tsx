"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Lock, Minus, Pause, Play, Plus, RotateCcw } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import type { Locale } from "@/i18n/locales";
import { OFFER_MIN, OFFER_START, OFFER_STEP, money } from "@/lib/offer";

type T = Dictionary["offer"]["show"];

// La tarjeta de ejemplo sube de a poco: parte tres saltos antes del monto final
const DEMO_FROM = Math.max(OFFER_MIN, OFFER_START - 3 * OFFER_STEP);

// Duración de cada escena (ms)
const DURATIONS = [5200, 5600, 6000, 4800];

const SHOTS = [
  {
    src: "/proyectos/minimarket-tu-punto-fijo-celular.webp",
    url: "market-tu-punto-fijo.vercel.app",
  },
  {
    src: "/proyectos/marines-herrera-accesorios-celular.webp",
    url: "marines-herrera.vercel.app",
  },
  {
    src: "/proyectos/zona-creativa-celular.webp",
    url: "zona-creativa-web.vercel.app",
  },
];

const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ""));

/**
 * Presentación tipo historia de Instagram: escenas que avanzan solas mientras la sección
 * está en pantalla. Se puede pausar y saltar de escena; con "reducir movimiento" no avanza sola.
 */
export function OfferShowcase({ t, lang }: { t: T; lang: Locale }) {
  const [scene, setScene] = useState(0);
  const [round, setRound] = useState(0); // al elegir una escena, su tiempo parte de cero
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
    };
  }, []);

  const running = visible && !paused && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setScene((s) => (s + 1) % DURATIONS.length), DURATIONS[scene]);
    return () => clearTimeout(id);
  }, [running, scene, round]);

  const go = (i: number) => {
    setScene(i);
    setRound((r) => r + 1);
  };
  const s = t.scenes[scene];

  return (
    <section
      ref={ref}
      aria-label={t.label}
      aria-roledescription="presentación"
      className="offer-show relative mx-auto w-full max-w-[26rem] elev elev-lg overflow-hidden rounded-[2rem] border border-line bg-card"
      style={{ "--dur": `${DURATIONS[scene]}ms` } as React.CSSProperties}
      data-running={running || undefined}
    >
      {/* Barras de avance, como en las historias */}
      <div className="relative z-10 flex items-center gap-1.5 px-5 pt-5">
        {DURATIONS.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={fill(t.goTo, { n: i + 1, total: DURATIONS.length })}
            aria-current={i === scene ? "step" : undefined}
            className="group flex h-6 flex-1 cursor-pointer items-center"
          >
            <span className="block h-1 w-full overflow-hidden rounded-full bg-line">
              <span
                key={i === scene ? `on-${scene}-${round}` : "off"}
                className={`block h-full rounded-full bg-accent ${
                  i < scene ? "w-full" : i === scene ? (reduced ? "w-full" : "offer-progress") : "w-0"
                }`}
              />
            </span>
          </button>
        ))}
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.play : t.pause}
            title={paused ? t.play : t.pause}
            className="ml-1 inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-ink transition hover:border-accent hover:text-accent"
          >
            {paused ? <Play aria-hidden className="h-4 w-4" /> : <Pause aria-hidden className="h-4 w-4" />}
          </button>
        )}
      </div>

      <div key={`${scene}-${round}`} className="offer-scene relative h-[30rem] px-6 pt-5 pb-7 sm:h-[31rem] sm:px-8">
        <h3 className="display text-4xl text-ink sm:text-5xl">
          {s.titleA} <span className="block text-accent">{s.titleB}</span>
        </h3>
        <p className="sr-only" aria-live={running ? "off" : "polite"}>
          {s.titleA} {s.titleB}
        </p>
        <div className="mt-6">
          {scene === 0 && <PriceScene t={t} lang={lang} animate={!reduced} />}
          {scene === 1 && <ChatScene t={t} lang={lang} />}
          {scene === 2 && <ShotsScene animate={running} />}
          {scene === 3 && <HalfScene t={t} />}
        </div>
        {scene === DURATIONS.length - 1 && (
          <button
            type="button"
            onClick={() => go(0)}
            aria-label={fill(t.goTo, { n: 1, total: DURATIONS.length })}
            className="absolute right-5 bottom-5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-line bg-bg text-muted transition hover:border-accent hover:text-accent"
          >
            <RotateCcw aria-hidden className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}

/** Escena 1: tarjeta donde el monto sube de a poco hasta la propuesta. */
function PriceScene({ t, lang, animate }: { t: T; lang: Locale; animate: boolean }) {
  const [count, setCount] = useState(DEMO_FROM);
  // Sin animación se muestra directo el monto final
  const amount = animate ? count : OFFER_START;

  useEffect(() => {
    if (!animate) return;
    let n = DEMO_FROM;
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        n += OFFER_STEP;
        setCount(n);
        if (n >= OFFER_START) clearInterval(id);
      }, 520);
    }, 900);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [animate]);

  return (
    <div
      aria-hidden
      className="paper enter rounded-3xl p-5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)]"
      style={{ "--d": "150ms" } as React.CSSProperties}
    >
      <div className="flex items-center justify-between">
        <p className="font-bold">{t.card}</p>
        <span className="rounded-full bg-bg-2 px-3 py-1 text-xs font-bold text-muted">{t.example}</span>
      </div>
      <p className="mt-1 text-sm text-muted">{t.cardProject}</p>
      <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-line px-2.5 py-3 sm:gap-3 sm:px-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted">
          <Minus className="h-4 w-4" />
        </span>
        <span key={amount} className="offer-tick text-[1.625rem] font-bold tabular-nums sm:text-3xl">
          {money(amount, lang)}
        </span>
        <span className="offer-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white">
          <Plus className="h-4 w-4" />
        </span>
      </div>
      <div className="shine shine-loop mt-4 flex min-h-12 items-center justify-center rounded-xl bg-brand font-bold text-navy">
        {t.cardSend}
      </div>
    </div>
  );
}

/** Escena 2: el cliente pregunta y llega la respuesta. */
function ChatScene({ t, lang }: { t: T; lang: Locale }) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  return (
    <div aria-hidden className="flex flex-col gap-3">
      <p
        className="enter max-w-[85%] self-end rounded-2xl rounded-br-md bg-brand px-4 py-3 font-bold text-navy"
        style={d(250)}
      >
        {fill(t.ask, { amount: money(OFFER_START, lang) })}
      </p>
      <div className="relative h-14">
        <span className="offer-typing absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-bg px-4 py-4 shadow-sm">
          <span className="offer-dot" />
          <span className="offer-dot" style={{ animationDelay: "0.15s" }} />
          <span className="offer-dot" style={{ animationDelay: "0.3s" }} />
        </span>
        <p className="offer-reply absolute top-0 left-0 inline-flex items-center gap-2 rounded-2xl rounded-bl-md bg-bg px-4 py-3 text-lg font-bold text-ink shadow-sm">
          <Check className="h-5 w-5 text-[#16a34a]" strokeWidth={3} />
          {t.yes}
        </p>
      </div>
      <p
        className="enter inline-flex items-center gap-2 self-start rounded-2xl border border-dashed border-accent px-4 py-3 font-bold text-accent"
        style={d(3000)}
      >
        <RotateCcw className="h-4 w-4" />
        {t.counter}
      </p>
    </div>
  );
}

/** Escena 3: proyectos reales pasando dentro de un celular. */
function ShotsScene({ animate }: { animate: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setI((n) => (n + 1) % SHOTS.length), 1900);
    return () => clearInterval(id);
  }, [animate]);

  return (
    <div aria-hidden className="relative mx-auto w-36 sm:w-40">
      <div className="enter relative aspect-[9/17] overflow-hidden rounded-[1.6rem] border-[6px] border-card-2 bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] light:border-navy">
        {SHOTS.map((shot, n) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt=""
            fill
            sizes="200px"
            loading="eager"
            className={`object-cover object-top transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <div className="absolute inset-x-[-4rem] -bottom-4 flex justify-center">
        <p
          key={i}
          className="offer-chip inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-bold whitespace-nowrap text-bg shadow-lg"
        >
          <Lock className="h-3.5 w-3.5" />
          {SHOTS[i].url}
        </p>
      </div>
    </div>
  );
}

/** Escena 4: el pago dividido en dos. */
function HalfScene({ t }: { t: T }) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  return (
    <div aria-hidden className="mt-2">
      <div className="enter flex items-end justify-between gap-4 border-t border-line-strong pt-4" style={d(150)}>
        <span className="display text-7xl text-accent sm:text-8xl">50%</span>
        <span className="pb-2 text-right text-sm font-bold tracking-[0.18em] text-muted uppercase">{t.first}</span>
      </div>
      <div className="enter mt-4 flex items-end justify-between gap-4 border-t border-line-strong pt-4" style={d(900)}>
        <span className="display offer-outline text-7xl sm:text-8xl">50%</span>
        <span className="pb-2 text-right text-sm font-bold tracking-[0.18em] text-muted uppercase">{t.second}</span>
      </div>
    </div>
  );
}
