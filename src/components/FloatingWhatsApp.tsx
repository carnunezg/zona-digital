import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function FloatingWhatsApp({ label, message }: { label: string; message: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      style={{ "--d": "1.8s" } as React.CSSProperties}
      className="enter group fixed right-4 bottom-4 z-50 inline-flex h-15 w-15 items-center justify-center rounded-full bg-brand text-on-brand shadow-[0_10px_30px_-8px_rgba(46,196,230,0.8)] ring-4 ring-bg transition hover:scale-110 sm:right-6 sm:bottom-6"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-brand opacity-40 [animation-duration:2.5s]" />
      <MessageCircle
        aria-hidden
        className="relative h-7 w-7 transition-transform duration-500 group-hover:-rotate-12"
        strokeWidth={2.25}
      />
    </a>
  );
}
