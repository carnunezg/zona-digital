import type { Dictionary } from "@/i18n/es";

type M = Dictionary["hero"]["mockup"];

const bars = [40, 52, 46, 66, 60, 100];
const times = ["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"];

const idx = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Toast({ title, text, color, delay, className }: { title: string; text?: string; color: string; delay: string; className: string }) {
  return (
    <div
      style={{ "--d": delay } as React.CSSProperties}
      className={`mock-toast absolute z-10 flex items-center gap-[1cqw] rounded-[1.2cqw] bg-white px-[1.4cqw] py-[1cqw] text-[#0B1530] shadow-[0_1.5cqw_4cqw_-1cqw_rgba(0,0,0,0.45)] ${className}`}
    >
      <span
        className="flex h-[3cqw] w-[3cqw] shrink-0 items-center justify-center rounded-full text-white"
        style={{ background: color }}
      >
        <svg viewBox="0 0 24 24" className="h-[1.7cqw] w-[1.7cqw]" fill="none" stroke="currentColor" strokeWidth="3.5">
          <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <b className="block text-[1.35cqw]">{title}</b>
        {text && <span className="block text-[1.1cqw] text-[#5B6684]">{text}</span>}
      </span>
    </div>
  );
}

/**
 * Ilustración animada del notebook con dashboard + celular con reserva.
 * Todas las medidas usan cqw (ancho del contenedor) para escalar igual en celular y escritorio.
 */
export function HeroMockup({ m }: { m: M }) {
  return (
    <div role="img" aria-label={m.label} className="@container relative w-full select-none">
      <div aria-hidden className="mock-enter relative aspect-[936/400] w-full">
        {/* Notebook */}
        <div className="absolute top-[2%] left-0 w-[77%]">
          <div className="rounded-t-[1.6cqw] border-[0.9cqw] border-b-0 border-card-2 bg-card-2 shadow-2xl light:border-navy light:bg-navy">
            <div className="flex aspect-[690/330] overflow-hidden rounded-t-[0.6cqw]">
              {/* Barra lateral */}
              <div className="w-[21%] bg-[#13214A] p-[1.3cqw] text-[1.05cqw] text-[#A9B3CC]">
                <div className="mb-[1.4cqw] flex items-center gap-[0.7cqw] font-bold text-[#F4F1EA]">
                  <span className="h-[1.9cqw] w-[1.9cqw] rounded-[0.4cqw] bg-[#2EC4E6]" />
                  {m.business}
                </div>
                {m.menu.map((item, i) => (
                  <div
                    key={item}
                    className={
                      i === 0
                        ? "mb-[0.6cqw] rounded-[0.4cqw] bg-[#2EC4E6] px-[0.8cqw] py-[0.6cqw] font-bold text-[#0B1530]"
                        : "px-[0.8cqw] py-[0.55cqw]"
                    }
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Contenido */}
              <div className="flex-1 bg-white p-[1.6cqw] text-[#0B1530]">
                <div className="flex items-center justify-between">
                  <span className="text-[1.6cqw] font-bold">{m.today}</span>
                  <span className="rounded-[0.4cqw] bg-[#1E8E4E] px-[0.9cqw] py-[0.45cqw] text-[0.95cqw] font-bold text-white">
                    {m.export}
                  </span>
                </div>
                <div className="mt-[1.3cqw] grid grid-cols-3 gap-[0.9cqw]">
                  {m.stats.map((s, i) => (
                    <div
                      key={s.label}
                      style={idx(i)}
                      className="mock-row rounded-[0.6cqw] bg-[#F3F5FA] px-[1cqw] py-[0.9cqw]"
                    >
                      <div className="text-[0.85cqw] font-semibold tracking-wide text-[#5B6684] uppercase">
                        {s.label}
                      </div>
                      <div className="mt-[0.3cqw] text-[1.8cqw] font-bold">{s.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-[1.4cqw] flex h-[6.4cqw] items-end gap-[0.9cqw]">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%`, ...idx(i) }}
                      className={`mock-bar flex-1 rounded-t-[0.2cqw] ${i === bars.length - 1 ? "bg-[#2EC4E6]" : "bg-[#DCE1EE]"}`}
                    />
                  ))}
                </div>
                <div className="mt-[1.2cqw] rounded-[0.6cqw] border border-[#E3E7F0]">
                  {m.rows.map((r, i) => (
                    <div
                      key={r.time}
                      style={idx(i + 3)}
                      className="mock-row flex items-center justify-between border-b border-[#E3E7F0] px-[1cqw] py-[0.75cqw] text-[1.05cqw] last:border-0"
                    >
                      <span>
                        <b className="mr-[0.8cqw]">{r.time}</b>
                        {r.text}
                      </span>
                      <span
                        className={`rounded-full px-[0.8cqw] py-[0.2cqw] text-[0.85cqw] font-bold ${
                          r.done ? "bg-[#E3F6EA] text-[#1E8E4E]" : "bg-[#DFF6FC] text-[#0B7FA3]"
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="mx-[-4%] h-[1.9cqw] rounded-b-[1.2cqw] bg-card-2 light:bg-[#1B2B5C]" />
        </div>

        {/* Celular */}
        <div className="mock-phone absolute top-0 right-0 h-full w-[21.5%] rounded-[3cqw] border-[1cqw] border-card-2 bg-white shadow-2xl light:border-navy">
          <div className="flex h-full flex-col px-[1.4cqw] pt-[1.8cqw] pb-[1.8cqw] text-[#0B1530]">
            <div className="mx-auto mb-[2cqw] h-[0.5cqw] w-[6cqw] rounded-full bg-[#DCE1EE]" />
            <div className="text-[1.75cqw] font-bold">{m.bookTitle}</div>
            <div className="mt-[1.2cqw] text-[0.9cqw] font-bold tracking-wide text-[#5B6684] uppercase">
              {m.chooseDay}
            </div>
            <div className="mt-[0.9cqw] grid grid-cols-4 gap-[0.6cqw] text-center text-[1.05cqw] font-bold">
              {m.days.map(([d, n], i) => (
                <div
                  key={d}
                  className={`rounded-[0.5cqw] border py-[0.5cqw] leading-tight ${
                    i === 1 ? "border-[#2EC4E6] bg-[#2EC4E6]" : "border-[#E3E7F0]"
                  }`}
                >
                  {d}
                  <br />
                  {n}
                </div>
              ))}
            </div>
            <div className="mt-[1.6cqw] text-[0.9cqw] font-bold tracking-wide text-[#5B6684] uppercase">
              {m.chooseTime}
            </div>
            <div className="mt-[0.9cqw] grid grid-cols-3 gap-[0.6cqw] text-center text-[1.05cqw] font-bold">
              {times.map((t, i) => (
                <div
                  key={t}
                  className={`rounded-[0.5cqw] border py-[0.7cqw] ${
                    i === 0
                      ? "border-[#E3E7F0] text-[#B4BBCC] line-through"
                      : i === 2
                        ? "mock-ring border-[#0B1530] bg-[#0B1530] text-white"
                        : "border-[#E3E7F0]"
                  }`}
                >
                  {t}
                </div>
              ))}
            </div>
            <div className="shine shine-loop mt-auto rounded-[0.8cqw] bg-[#2EC4E6] py-[1.2cqw] text-center text-[1.1cqw] font-bold">
              {m.confirm}
            </div>
          </div>
        </div>

        {/* Notificaciones flotantes */}
        <Toast
          title={m.toastTitle}
          text={m.toastText}
          color="#2EC4E6"
          delay="2.3s"
          className="right-[15%] -top-[6%]"
        />
        <Toast title={m.reminder} color="#1E8E4E" delay="3s" className="bottom-[14%] -left-[1.5%]" />
      </div>
    </div>
  );
}
