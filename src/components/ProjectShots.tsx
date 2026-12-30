"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { LoaderCircle, Maximize2, X } from "lucide-react";
import type { Dictionary } from "@/i18n/es";
import { blurData } from "@/lib/blur";

type Item = Dictionary["projects"]["items"][number];
type Labels = { view: string; close: string; desktop: string; mobile: string };

/** Capturas del proyecto (computador + celular) que se amplían en una ventana. */
export function ProjectShots({ item, t }: { item: Item; t: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  // Las imágenes grandes se descargan recién al abrir la ventana
  const [opened, setOpened] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const ratio = item.mobileRatio ?? "600 / 1298";
  const [w, h] = ratio.split("/").map(Number);

  function show(next: typeof view) {
    if (next !== view) setLoaded(false);
    setView(next);
  }

  function open() {
    setOpened(true);
    show("desktop");
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`${t.view}: ${item.name}`}
        className="relative block w-full cursor-zoom-in rounded-2xl pr-[9%] pb-[14%] text-left"
      >
        {/* Navegador */}
        <span className="block overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] transition duration-700 group-hover:-translate-y-1">
          <span className="flex items-center gap-1.5 border-b border-[#E3E7F0] bg-[#F3F5FA] px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
            <span className="ml-3 hidden truncate rounded-md bg-white px-3 py-0.5 text-[0.7rem] text-[#5B6684] sm:block">
              {item.name}
            </span>
          </span>
          <span className="relative block aspect-[16/10]">
            <Image
              src={item.desktop}
              placeholder={blurData[item.desktop] ? "blur" : "empty"}
              blurDataURL={blurData[item.desktop]}
              alt={item.desktopAlt}
              fill
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover object-top"
            />
          </span>
        </span>
        <span className="absolute right-0 bottom-0 block w-[30%] rounded-[1.4rem] border-[5px] border-navy bg-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 transition duration-700 group-hover:-translate-y-2 group-hover:rotate-1 sm:rounded-[1.8rem] sm:border-[7px]">
          <span
            style={{ aspectRatio: ratio }}
            className="relative block overflow-hidden rounded-[1rem] sm:rounded-[1.3rem]"
          >
            <Image
              src={item.mobile}
              placeholder={blurData[item.mobile] ? "blur" : "empty"}
              blurDataURL={blurData[item.mobile]}
              alt={item.mobileAlt}
              fill
              sizes="(min-width: 1024px) 190px, 30vw"
              className="object-cover object-top"
            />
          </span>
        </span>
        <span className="absolute bottom-0 left-0 flex items-center gap-2 text-sm font-bold text-accent">
          <Maximize2 aria-hidden className="h-4 w-4" />
          {t.view}
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={item.name}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="shots m-auto h-dvh max-h-none w-full max-w-none flex-col overflow-hidden border border-line bg-card text-ink open:flex sm:h-[min(92dvh,56rem)] sm:w-[min(94vw,80rem)] sm:rounded-3xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
          <p className="hidden min-w-0 truncate text-lg font-bold sm:block">{item.name}</p>
          <div className="flex gap-1">
            {(["desktop", "mobile"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => show(v)}
                className="min-h-11 cursor-pointer rounded-xl px-4 text-[0.9375rem] font-bold text-muted transition hover:text-ink aria-pressed:bg-brand aria-pressed:text-on-brand"
              >
                {t[v]}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-bg px-4 text-[0.9375rem] font-bold transition hover:border-accent hover:text-accent">
            <X aria-hidden className="h-5 w-5" />
            {t.close}
          </button>
        </div>
        {/* En el celular la captura de computador se desliza hacia el lado para poder leerla */}
        <div tabIndex={0} key={view} className="relative min-h-0 flex-1 overflow-auto bg-bg-2 p-4 sm:p-6">
          {!loaded && (
            <LoaderCircle
              aria-hidden
              className="absolute top-1/2 left-1/2 -mt-4 -ml-4 h-8 w-8 animate-spin text-muted"
            />
          )}
          {opened &&
            (view === "desktop" ? (
              <Image
                src={item.desktop}
              placeholder={blurData[item.desktop] ? "blur" : "empty"}
              blurDataURL={blurData[item.desktop]}
                alt={item.desktopAlt}
                width={1600}
                height={1000}
                onLoad={() => setLoaded(true)}
                sizes="(min-width: 1280px) 1232px, (min-width: 900px) 92vw, 900px"
                className="mx-auto h-auto w-full min-w-[56rem] rounded-xl lg:min-w-0"
              />
            ) : (
              <Image
                src={item.mobile}
              placeholder={blurData[item.mobile] ? "blur" : "empty"}
              blurDataURL={blurData[item.mobile]}
                alt={item.mobileAlt}
                width={w}
                height={h}
                onLoad={() => setLoaded(true)}
                sizes="400px"
                className="mx-auto h-auto w-full max-w-[25rem] rounded-xl"
              />
            ))}
        </div>
      </dialog>
    </>
  );
}
