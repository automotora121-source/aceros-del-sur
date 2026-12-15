import Image from "next/image";
import { site } from "@/config";

/**
 * Ícono + nombre + tagline (alineados a la izquierda). variant="light" (texto carbón, para fondos claros)
 * o "dark" (texto blanco, para fondos oscuros).
 */
export function Logo({
  variant = "light",
  priority = false,
  compact = false,
  large = false,
  className = "",
}: {
  variant?: "light" | "dark";
  priority?: boolean;
  /** Versión levemente más chica (navbar con scroll), con transition */
  compact?: boolean;
  /** Versión ampliada para el footer. */
  large?: boolean;
  className?: string;
}) {
  const { brand } = site;
  const color = variant === "dark" ? "text-white" : "text-ink";
  return (
    <span className={`inline-flex items-center gap-3 ${color} ${className}`}>
      {brand.logo && (
        <Image
          src={brand.logo.src}
          alt={brand.logo.alt}
          width={96}
          height={90}
          loading={priority ? "eager" : "lazy"}
          className={`shrink-0 object-contain transition-[width,height] duration-300 ${large ? "h-16 w-16" : compact ? "h-9 w-9" : "h-11 w-11"}`}
        />
      )}
      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-brand font-extrabold uppercase tracking-[0.04em] transition-[font-size] duration-300 ${
            large ? "text-[1.65rem]" : compact ? "text-[1.25rem]" : "text-[1.45rem]"
          }`}
        >
          {brand.logoText}
        </span>
        <span className="mt-1.5 text-[11px] font-normal tracking-[0.08em]">
          {brand.tagline}
        </span>
      </span>
    </span>
  );
}
