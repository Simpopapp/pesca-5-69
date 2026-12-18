import { useRef, useState, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Envolve um botão ou link e desloca o conteúdo na direção do cursor.
 * Só reage a mouse; toque e `prefers-reduced-motion` ficam parados.
 */
export function MagneticButton({
  children,
  className,
  strength = 12,
}: {
  children: ReactNode;
  className?: string | undefined;
  strength?: number | undefined;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const halfWidth = rect.width / 2 || 1;
    const halfHeight = rect.height / 2 || 1;

    setOffset({
      x: ((event.clientX - (rect.left + halfWidth)) / halfWidth) * strength,
      y: ((event.clientY - (rect.top + halfHeight)) / halfHeight) * strength,
    });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={cn("inline-flex", className)}
    >
      <span
        className="magnetic__inner"
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      >
        {children}
      </span>
    </span>
  );
}
