import { LogoMark, TypeWord } from "./Logo";

/**
 * Entrada animada al abrir la página: el logo se arma y el telón sube.
 * Solo se muestra si el script inicial marcó <html data-intro> (primera vez en la visita,
 * con JavaScript y sin "reducir movimiento"). Es decorativa: no bloquea ni se lee.
 */
export function Intro({ tagline }: { tagline: string }) {
  return (
    <div aria-hidden className="intro">
      <div className="intro-inner flex items-center gap-4 sm:gap-5">
        <LogoMark className="h-16 w-16 sm:h-20 sm:w-20" />
        <span className="flex flex-col leading-none">
          <span className="text-2xl font-extrabold tracking-[0.12em] text-ink sm:text-4xl">
            <TypeWord text="ZONA" /> <TypeWord text="DIGITAL" start={5} className="text-accent" />
          </span>
          <span className="logo-line mt-2.5 block h-1 w-12 bg-accent" />
          <span className="logo-tag mt-2.5 text-[0.65rem] font-semibold tracking-[0.3em] text-muted uppercase sm:text-xs">
            {tagline}
          </span>
        </span>
      </div>
      <span className="intro-bar" />
    </div>
  );
}
