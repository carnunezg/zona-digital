"use client";

import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { BLOB_BOX, MIN_R, inkBlob } from "@/lib/inkBlob";
import { themeColors } from "@/lib/theme";

/**
 * Alterna data-theme en <html> y lo guarda en localStorage.
 * En navegadores compatibles, el nuevo tema se derrama desde el botón como una mancha de tinta
 * (dos manchas al azar que crecen desfasadas, con gotitas en el borde).
 * El ícono se cambia solo con CSS (variante light:), así no hay desajuste al hidratar.
 */
export function ThemeToggle({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    const apply = () => {
      root.setAttribute("data-theme", next);
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[next]);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* almacenamiento no disponible: el cambio dura solo esta visita */
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce || !ref.current) {
      apply();
      return;
    }

    const r = ref.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    // Tamaño final: el borde más hundido de la mancha debe pasar la esquina más lejana
    const end = Math.ceil((radius / MIN_R) * BLOB_BOX * 1.05);
    const frame = (a: number, b: number) => ({
      maskSize: `${a}px ${a}px, ${b}px ${b}px`,
      maskPosition: `${x - a / 2}px ${y - a / 2}px, ${x - b / 2}px ${y - b / 2}px`,
    });

    root.setAttribute("data-vt", "theme");
    root.style.setProperty("--ink", `${inkBlob()}, ${inkBlob()}`);
    const transition = document.startViewTransition(apply);
    transition.ready.then(() => {
      root.animate([frame(0, 0), frame(end * 0.32, end * 0.2), frame(end, end * 0.9)], {
        duration: 1100,
        easing: "cubic-bezier(0.55, 0, 0.25, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      });
    });
    transition.finished.finally(() => {
      root.removeAttribute("data-vt");
      root.style.removeProperty("--ink");
    });
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-card text-ink transition hover:border-accent hover:text-accent"
    >
      <Sun aria-hidden className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90 light:hidden" />
      <Moon aria-hidden className="hidden h-5 w-5 transition-transform duration-500 group-hover:-rotate-12 light:block" />
    </button>
  );
}
