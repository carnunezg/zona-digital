type LogoMarkProps = { className?: string; title?: string; animate?: boolean };

/**
 * Isotipo: cuadrado celeste con la Z calada y el cursor crema.
 * Con `animate`, al aparecer en pantalla el cuadro entra, la Z se dibuja y el cursor parpadea.
 */
export function LogoMark({ className, title, animate = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`logo-mark ${className ?? ""}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      data-reveal={animate ? "logo" : undefined}
    >
      <rect className="logo-box" x="4" y="4" width="112" height="112" rx="18" fill="#2EC4E6" />
      <path
        className="logo-z"
        d="M30 32h60L30 88h60"
        pathLength={1}
        fill="none"
        stroke="#0B1530"
        strokeWidth="15"
        strokeLinejoin="miter"
      />
      <rect className="logo-cursor" x="84" y="82" width="12" height="12" fill="#F4F1EA" />
    </svg>
  );
}

/** Letras sueltas para que la palabra se escriba una a una. */
export function TypeWord({ text, start = 0, className }: { text: string; start?: number; className?: string }) {
  return (
    <span className={className}>
      {[...text].map((ch, i) => (
        <span key={i} className="logo-ch" style={{ "--c": start + i } as React.CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** Logo completo con wordmark "ZONA DIGITAL" (se escribe al aparecer) y bajada. */
export function Logo({ tagline, compact = false }: { tagline: string; compact?: boolean }) {
  return (
    <span data-reveal="logo" className="logo flex items-center gap-3">
      <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-extrabold tracking-[0.12em] text-ink sm:text-lg" aria-label="ZONA DIGITAL">
          <TypeWord text="ZONA" /> <TypeWord text="DIGITAL" start={5} className="text-accent" />
        </span>
        <span aria-hidden className="logo-line mt-1.5 block h-0.5 w-8 bg-accent" />
        <span
          className={`logo-tag mt-1.5 hidden text-[0.6rem] font-semibold tracking-[0.28em] text-muted uppercase sm:block ${compact ? "xl:hidden" : ""}`}
        >
          {tagline}
        </span>
      </span>
    </span>
  );
}
