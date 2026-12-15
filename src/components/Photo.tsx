import Image from "next/image";
import sizes from "@/data/image-sizes.json";

/**
 * Foto que cubre su contenedor, con width/height reales del archivo.
 * `hero` = foto principal de la página: se carga de inmediato; el resto, lazy.
 * Los tamaños se regeneran con scripts/make-og.mjs.
 */
export function Photo({ src, alt, hero = false, sizes: slot = "100vw", className = "", style }: {
  src: string;
  alt: string;
  hero?: boolean;
  /** Atributo `sizes`: ancho que ocupa la foto en pantalla */
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [width, height] = (sizes as Record<string, number[]>)[src] ?? [1200, 900];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={slot}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : undefined}
      className={`absolute inset-0 h-full w-full ${className}`}
      style={style}
    />
  );
}
