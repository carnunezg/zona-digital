type LogoMarkProps = { className?: string; title?: string };

/** Isotipo: cuadrado celeste con la Z calada y el cursor crema. */
export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="4" y="4" width="112" height="112" rx="18" fill="#2EC4E6" />
      <path
        d="M30 32h60L30 88h60"
        fill="none"
        stroke="#0B1530"
        strokeWidth="15"
        strokeLinejoin="miter"
      />
      <rect x="84" y="82" width="12" height="12" fill="#F4F1EA" />
    </svg>
  );
}

/** Logo completo con wordmark "ZONA DIGITAL" y bajada. */
export function Logo({ tagline, compact = false }: { tagline: string; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className={compact ? "h-9 w-9" : "h-11 w-11"} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-extrabold tracking-[0.12em] text-ink sm:text-lg">
          ZONA <span className="text-accent">DIGITAL</span>
        </span>
        <span aria-hidden className="mt-1.5 block h-0.5 w-8 bg-accent" />
        <span className={`mt-1.5 hidden text-[0.6rem] font-semibold tracking-[0.28em] text-muted uppercase sm:block ${compact ? "xl:hidden" : ""}`}>
          {tagline}
        </span>
      </span>
    </span>
  );
}
