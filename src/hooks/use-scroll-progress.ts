import { useEffect, useState } from "react";

/**
 * Progresso 0..1 do scroll até `distance` pixels.
 * Retorna 0 quando o usuário pediu menos movimento.
 */
export function useScrollProgress(distance = 700) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) return;

    let frame = 0;

    const read = () => {
      frame = 0;
      const next = Math.min(1, Math.max(0, window.scrollY / distance));
      setProgress(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [distance]);

  return progress;
}
