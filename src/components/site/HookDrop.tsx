import { useRef, type CSSProperties, type ReactNode } from "react";

import { useSectionProgress } from "@/hooks/use-section-progress";
import { cn } from "@/lib/utils";

/**
 * A linha desce pela banda anterior e, ao chegar, puxa o bloco seguinte para cima.
 *
 * Envolve o conteúdo da seção que chega. A camada do anzol atravessa a fronteira
 * para cima e é puramente decorativa: `aria-hidden`, sem captura de ponteiro.
 *
 * Com `prefers-reduced-motion` a linha já entra estendida e nada se desloca.
 */

const DROP_RUN = 0.72;
const PULL_START = 0.5;
const PULL_RUN = 0.35;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function HookGlyph({ className }: { className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 24 34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1v15a7 7 0 1 1-7-7" />
      <path d="M5 9 3 13l3.6 1.2" />
      <circle cx="12" cy="3" r="1.6" />
    </svg>
  );
}

export function HookDrop({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const progress = useSectionProgress(ref, { lead: 0.55 });

  const drop = easeOut(Math.min(1, progress / DROP_RUN));
  const pull = Math.min(1, Math.max(0, (progress - PULL_START) / PULL_RUN));

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-64 z-20 h-64"
      >
        <div
          className="absolute left-1/2 top-0 flex -translate-x-1/2 flex-col items-center"
          style={{ height: `${drop * 100}%` }}
        >
          <div className="w-px flex-1 bg-gradient-to-b from-transparent via-brass/45 to-brass" />
          <HookGlyph className="h-9 w-6 shrink-0 text-brass" />
        </div>
      </div>

      <div className="hook-pull" style={{ "--hook-pull": pull } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}
