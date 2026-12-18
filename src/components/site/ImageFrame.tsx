import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Moldura de imagem com aspecto fixo e fallback em gradiente.
 * O layout nunca colapsa se a imagem falhar ou ainda estiver carregando.
 * Com `caption`, o bloco vira uma figura com legenda na voz de registro.
 */
export function ImageFrame({
  src,
  alt,
  className,
  eager = false,
  ratio = "4 / 3",
  caption,
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  eager?: boolean | undefined;
  ratio?: string | undefined;
  caption?: string | undefined;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Uma imagem servida pelo SSR ou já em cache pode terminar de carregar antes
  // de o React anexar o onLoad. Nesse caso o evento nunca dispara e a moldura
  // ficaria vazia para sempre — então conferimos o estado real do elemento.
  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    if (el.complete) {
      if (el.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, [src]);

  const frame = (
    <div
      className={cn("image-frame", !caption && className)}
      style={{ aspectRatio: ratio }}
    >
      {failed ? (
        <span className="absolute inset-0 grid place-items-center px-6 text-center font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
          imagem indisponível
        </span>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={eager ? "high" : "auto"}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn("image-frame__img", loaded && "is-loaded")}
        />
      )}
    </div>
  );

  if (!caption) return frame;

  return (
    <figure className={className}>
      {frame}
      <figcaption className="type-data mt-3">{caption}</figcaption>
    </figure>
  );
}
