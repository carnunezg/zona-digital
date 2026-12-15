"use client";

import { useEffect } from "react";

/**
 * Efectos de movimiento de todo el sitio (sin librerías):
 *  - [data-reveal]     aparece al entrar en pantalla
 *  - [data-count]      el precio baja hasta su valor (ej. "$299.990" → "$249.990")
 *  - [data-spotlight]  foco de luz que sigue al cursor
 *  - [data-tilt]       inclinación 3D según la posición del cursor
 *  - <header>          sombra al hacer scroll
 *  - #contacto         marca <html data-at-contact> de ahí hacia abajo, para retirar el botón flotante
 */
export function MotionEffects() {
  useEffect(() => {
    (window as unknown as { __zdMotion?: boolean }).__zdMotion = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    // --- Aparición al hacer scroll + contadores ---
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            if (el.hasAttribute("data-count")) countUp(el);
            else el.classList.add("is-visible");
            io.unobserve(el);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      reveals.forEach((el) => io.observe(el));
      counters.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // --- Pausar animaciones continuas de las secciones fuera de pantalla ---
    if ("IntersectionObserver" in window) {
      const root = document.documentElement;
      const zones = document.querySelectorAll<HTMLElement>("section, .marquee-wrap");
      let first = true;
      const loopIo = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) entry.target.classList.toggle("in-view", entry.isIntersecting);
          if (first) {
            first = false;
            root.setAttribute("data-loops", ""); // recién ahora se activan las pausas
          }
        },
        { rootMargin: "120px 0px" },
      );
      zones.forEach((el) => {
        el.setAttribute("data-loop", "");
        loopIo.observe(el);
      });
      cleanups.push(() => {
        loopIo.disconnect();
        root.removeAttribute("data-loops");
      });
    }

    // --- Foco de luz e inclinación 3D (solo con mouse) ---
    if (finePointer && !reduce) {
      let frame = 0;
      const onMove = (e: PointerEvent) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const target = e.target as Element | null;
          const card = target?.closest<HTMLElement>("[data-spotlight]");
          if (card) {
            const r = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - r.left}px`);
            card.style.setProperty("--my", `${e.clientY - r.top}px`);
          }
          document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > window.innerHeight) return;
            const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
            const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
            el.style.transform = `perspective(1400px) rotateY(${dx * 9}deg) rotateX(${-dy * 7}deg)`;
          });
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(frame);
      });
    }

    // --- Encabezado con sombra al hacer scroll ---
    const header = document.querySelector("header");
    const onScroll = () => header?.toggleAttribute("data-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // --- Retirar el botón flotante al llegar a Contacto ---
    const contact = document.getElementById("contacto");
    if (contact && "IntersectionObserver" in window) {
      const root = document.documentElement;
      const contactIo = new IntersectionObserver(
        ([entry]) =>
          root.toggleAttribute("data-at-contact", entry.isIntersecting || entry.boundingClientRect.top < 0),
        { rootMargin: "0px 0px -25% 0px" },
      );
      contactIo.observe(contact);
      cleanups.push(() => {
        contactIo.disconnect();
        root.removeAttribute("data-at-contact");
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}

/**
 * Anima "$249.990" bajando desde un precio más alto (data-count="299990", o el doble si
 * está vacío), para que se sienta como un descuento. Respeta el separador de miles original.
 */
function countUp(el: HTMLElement) {
  const original = el.textContent ?? "";
  const match = original.match(/^(\D*)(\d[\d.,]*)(.*)$/);
  if (!match) return;
  const [, prefix, num, suffix] = match;
  const sep = num.replace(/\d/g, "")[0] ?? "";
  const target = parseInt(num.replace(/\D/g, ""), 10);
  const given = parseInt(el.dataset.count ?? "", 10);
  const from = given > target ? given : target * 2;
  const format = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  const duration = 1800;
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(2, -10 * t); // easeOutExpo
    const value = Math.round((from - (from - target) * eased) / 10) * 10;
    el.textContent = t < 1 ? `${prefix}${format(value)}${suffix}` : original;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
