"use client";

import { useEffect, useRef, useState } from "react";

/* Muestra la imagen solo si el archivo existe; si no, queda el diseño de fondo. */
export function SafeImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "missing">("loading");

  useEffect(() => {
    const img = ref.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? "ok" : "missing");
  }, [src]);

  if (status === "missing") return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={`safe-image ${status === "ok" ? "loaded" : ""} ${className ?? ""}`}
      onLoad={() => setStatus("ok")}
      onError={() => setStatus("missing")}
    />
  );
}
