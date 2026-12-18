import { useEffect, useState, type RefObject } from "react";

/**
 * Progresso 0..1 da travessia de um elemento pela viewport.
 *
 * 0 quando o topo do elemento entra pela base da viewport,
 * 1 quando o topo chega a `lead` da altura visível.
 *
 * Diferente de `useScrollProgress`, que mede o documento inteiro: este mede a
 * própria seção, e é o que a cena do anzol precisa para descer junto com a
 * entrada do bloco seguinte.
 *
 * Com `prefers-reduced-motion` retorna 1 — nada nasce escondido.
 */
export function useSectionProgress(
  ref: RefObject<HTMLElement | null>,
  { lead = 0.55 }: { lead?: number | undefined } = {},
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setProgress(1);
      return;
    }

    let frame = 0;

    const read = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = viewport;
      const end = viewport * (1 - lead);
      const span = start - end || 1;
      const next = (start - rect.top) / span;
      setProgress(Math.min(1, Math.max(0, next)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref, lead]);

  return progress;
}
