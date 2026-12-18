import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Rótulo de seção na voz de registro (mono).
 * `index` coloca o número de arquivo antes do traço.
 * `onDeep` troca a tinta para a versão lida sobre as bandas escuras.
 */
export function SectionLabel({
  children,
  accent = false,
  onDeep = false,
  className,
  index,
}: {
  children: ReactNode;
  accent?: boolean | undefined;
  onDeep?: boolean | undefined;
  className?: string | undefined;
  index?: string | undefined;
}) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {index ? (
        <span
          className={cn(
            "font-mono text-[0.6875rem] font-medium tracking-[0.18em]",
            onDeep ? "text-on-deep/70" : "text-clay",
          )}
        >
          {index}
        </span>
      ) : null}
      <span
        aria-hidden
        className={cn(
          "h-px w-12 shrink-0",
          accent ? "bg-clay" : onDeep ? "bg-on-deep/30" : "bg-line",
        )}
      />
      <span
        className={cn(
          "font-mono text-[0.6875rem] font-medium uppercase tracking-[0.22em]",
          onDeep ? "text-on-deep/70" : "text-muted-foreground",
        )}
      >
        {children}
      </span>
    </div>
  );
}
