import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Número que conta até `to` quando entra na viewport.
 * O valor final já sai no markup: sem divergência entre servidor e navegador,
 * e com `prefers-reduced-motion` a contagem simplesmente não acontece.
 */
export function Counter({
  to,
  decimals = 0,
  prefix,
  suffix,
  className,
  duration = 1400,
}: {
  to: number;
  decimals?: number | undefined;
  prefix?: string | undefined;
  suffix?: string | undefined;
  className?: string | undefined;
  duration?: number | undefined;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(to);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRunning(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(to * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else setValue(to);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, to, duration]);

  const text = value.toFixed(decimals).replace(".", ",");

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}
