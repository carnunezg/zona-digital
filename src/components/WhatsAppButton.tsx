import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

type Props = {
  message?: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  /** Brillo que cruza el botón cada pocos segundos */
  loop?: boolean;
  className?: string;
};

/** Enlace real a WhatsApp con mensaje prellenado, con estilo de botón. */
export function WhatsAppButton({
  message,
  children,
  variant = "solid",
  size = "md",
  loop = false,
  className = "",
}: Props) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-xl font-bold transition duration-300 focus-visible:outline-offset-4 hover:-translate-y-0.5 active:translate-y-0";
  const sizes = size === "lg" ? "px-6 py-4 text-base sm:text-lg" : "min-h-11 px-5 py-2.5 text-sm";
  const variants =
    variant === "solid"
      ? `shine ${loop ? "shine-loop" : ""} bg-brand text-on-brand shadow-[0_8px_30px_-12px_rgba(46,196,230,0.7)] hover:shadow-[0_14px_40px_-10px_rgba(46,196,230,0.85)]`
      : "border border-line bg-card text-ink hover:border-accent hover:text-accent";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${sizes} ${variants} ${className}`}
    >
      <MessageCircle
        aria-hidden
        className={`transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${size === "lg" ? "h-6 w-6" : "h-4.5 w-4.5"}`}
      />
      {children}
    </a>
  );
}
