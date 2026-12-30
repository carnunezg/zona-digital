/** Piezas de diseño reutilizables. */

import { Children, cloneElement, isValidElement } from "react";

/**
 * Envuelve cada palabra de un título en <span class="word"> para que entren una tras otra.
 * Respeta los elementos internos (ej. la palabra destacada en celeste).
 */
export function splitWords(node: React.ReactNode, counter = { i: 0 }): React.ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .map((part, k) =>
          /^\s*$/.test(part) ? (
            part
          ) : (
            <span key={k} className="word" style={{ "--w": counter.i++ } as React.CSSProperties}>
              {part}
            </span>
          ),
        );
    }
    if (isValidElement<{ children?: React.ReactNode }>(child)) {
      return cloneElement(child, undefined, splitWords(child.props.children, counter));
    }
    return child;
  });
}

/** Retraso escalonado para animaciones: style={stagger(i)} */
export function stagger(i: number, step = 100, base = 0) {
  return { "--d": `${base + i * step}ms`, "--i": i } as React.CSSProperties;
}

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative overflow-hidden py-20 sm:py-28 ${className}`}>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  subtitle,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="relative max-w-3xl">
      <p data-reveal className="eyebrow">
        {eyebrow}
      </p>
      <h2 id={id} data-reveal className="split-title display mt-3 text-5xl text-ink sm:text-6xl lg:text-7xl">
        {splitWords(title)}
      </h2>
      {subtitle && (
        <p data-reveal style={stagger(2)} className="mt-4 text-lg text-muted sm:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** Círculo decorativo grande, como en los anuncios. */
export function DecoCircle({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute -z-0 aspect-square rounded-full bg-deco ${className}`} />
  );
}

/** Ícono de línea dentro de un cuadrado suave. */
export function IconBox({ children, solid = false }: { children: React.ReactNode; solid?: boolean }) {
  return (
    <span
      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${
        solid ? "bg-brand text-on-brand" : "border border-line bg-card-2 text-accent light:bg-card"
      }`}
    >
      {children}
    </span>
  );
}

/** Número que cuenta al aparecer; los lectores de pantalla leen solo el valor final. */
/**
 * Precio animado que baja hasta su valor real, para dar sensación de descuento.
 * `from`: precio desde el que parte (ej. el precio normal tachado); si no hay, parte del doble.
 */
export function CountUp({ value, from, className = "" }: { value: string; from?: string; className?: string }) {
  if (!/\d/.test(value)) return <span className={className}>{value}</span>;
  const start = from ? from.replace(/\D/g, "") : "";
  return (
    <span className={className}>
      <span aria-hidden data-count={start}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
