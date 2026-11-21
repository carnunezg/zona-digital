import {
  Activity,
  Clock,
  Globe,
  History,
  Lock,
  Mail,
  MessageCircle,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { CountUp, DecoCircle, Section, stagger } from "./ui";

const includeIcons = [Globe, Server, Lock, Mail, History, Activity];
const guaranteeIcons = [ShieldCheck, Clock, MessageCircle, Zap];

export function Maintenance({ d }: { d: Dictionary }) {
  const m = d.maintenance;
  return (
    <Section id="mantencion" labelledBy="maint-title" className="bg-bg-2">
      <DecoCircle className="top-1/3 -right-1/3 w-[80%]" />
      <div className="relative">
        <p data-reveal className="eyebrow">
          {m.eyebrow}
        </p>
        <h2
          id="maint-title"
          data-reveal
          style={stagger(1)}
          className="display mt-3 max-w-4xl text-5xl text-ink sm:text-6xl lg:text-7xl"
        >
          {m.title}
        </h2>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {m.items.map((item, i) => {
            const f = item.featured;
            return (
              <li key={item.name} data-reveal={i === 0 ? "left" : "right"} style={stagger(i, 150)}>
                <div
                  data-spotlight
                  className={`lift relative h-full rounded-3xl p-7 sm:p-9 ${
                    f
                      ? "glow-border border-[3px] border-brand bg-feat text-feat-ink"
                      : "border border-line bg-card text-ink hover:border-accent/50"
                  }`}
                >
                  {f && (
                    <span className="absolute -top-4 right-7 z-10 rounded-full bg-brand px-4 py-1.5 text-xs font-extrabold tracking-[0.15em] text-on-brand uppercase shadow-lg">
                      {m.badge}
                    </span>
                  )}
                  <p
                    className={`text-xs font-bold tracking-[0.2em] uppercase ${f ? "text-feat-muted" : "text-muted"}`}
                  >
                    {item.kicker}
                  </p>
                  <h3 className="display mt-3 text-4xl">{item.name}</h3>
                  <p className="mt-3 flex items-baseline gap-2">
                    <CountUp
                      value={item.price}
                      className={`display text-6xl tabular-nums sm:text-7xl ${f ? "text-feat-accent" : "text-accent"}`}
                    />
                    <span className={`text-lg font-bold ${f ? "text-feat-muted" : "text-muted"}`}>{m.perMonth}</span>
                  </p>
                  <p
                    className={`mt-5 border-t pt-5 text-lg ${
                      f ? "border-feat-muted/30 text-feat-muted" : "border-line text-muted"
                    }`}
                  >
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <h3 data-reveal className="mt-14 text-sm font-bold tracking-[0.22em] text-muted uppercase">
          {m.includesTitle}
        </h3>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
          {m.includes.map((inc, i) => {
            const Icon = includeIcons[i];
            return (
              <li key={inc} data-reveal="zoom" style={stagger(i, 70)}>
                <div className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-card-2 px-5 py-4 text-base font-bold text-ink transition duration-300 hover:-translate-y-1 hover:border-accent light:bg-card sm:text-lg">
                  <Icon
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-accent transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12"
                    strokeWidth={1.75}
                  />
                  {inc}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="relative mt-10 py-8">
          <div aria-hidden data-reveal="line" className="absolute inset-x-0 top-0 h-px bg-line" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {m.guarantees.map((g, i) => {
              const Icon = guaranteeIcons[i];
              return (
                <li key={g.strong} data-reveal style={stagger(i, 110)} className="flex gap-3 text-ink/90">
                  <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span>
                    <strong className="text-ink">{g.strong}</strong>
                    {g.rest}
                  </span>
                </li>
              );
            })}
          </ul>
          <div aria-hidden data-reveal="line" className="absolute inset-x-0 bottom-0 h-px bg-line" />
        </div>

        <p data-reveal className="mt-6 rounded-2xl bg-card px-5 py-4 text-sm text-muted sm:text-base">
          {m.disclaimer}
        </p>
      </div>
    </Section>
  );
}
