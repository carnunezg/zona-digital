/** Dos cintas cruzadas con los servicios, en movimiento continuo (decorativas). */
export function Marquee({ items }: { items: string[] }) {
  const row = (reverse: boolean, outline: boolean) => (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="flex shrink-0 items-center">
          {items.map((item) => (
            <li key={item} className="flex items-center">
              <span
                className={`display px-6 text-3xl whitespace-nowrap sm:text-5xl ${
                  outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--muted)]" : "text-on-brand"
                }`}
              >
                {item}
              </span>
              <span className={`h-3 w-3 shrink-0 sm:h-4 sm:w-4 ${outline ? "bg-accent" : "bg-cream"}`} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <div aria-hidden className="marquee-wrap relative overflow-hidden py-10">
      <div className="-mx-8 -rotate-2 bg-brand py-4 shadow-[0_20px_50px_-20px_rgba(46,196,230,0.6)] sm:py-5">
        {row(false, false)}
      </div>
      <div className="-mx-8 mt-[-0.6rem] rotate-1 border-y border-line bg-card py-3 opacity-90 sm:py-4">
        {row(true, true)}
      </div>
    </div>
  );
}
