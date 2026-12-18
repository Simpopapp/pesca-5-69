import type { ReactNode } from "react";

import { ContourLines } from "@/components/site/ContourLines";
import { cn } from "@/lib/utils";

const TONES = {
  paper: "bg-paper text-foreground",
  sand: "bg-sand text-foreground",
  deep: "bg-moss-deep text-on-deep",
  water: "bg-water-deep text-on-deep",
} as const;

const CONTOUR_TONES = {
  paper: "text-line",
  sand: "text-line",
  deep: "text-on-deep/20",
  water: "text-on-deep/25",
} as const;

export type SectionTone = keyof typeof TONES;

/**
 * Bloco vertical padrão. Quando `tone` é informado, aplica o fundo da marca e
 * monta a camada de batimetria por trás do conteúdo — sem `overflow: hidden`
 * na própria seção, para não quebrar os elementos sticky dos filhos.
 */
export function Section({
  id,
  className,
  children,
  tone,
  rings = 7,
}: {
  id?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
  tone?: SectionTone | undefined;
  rings?: number | undefined;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative isolate py-[clamp(5rem,12vw,11rem)]",
        tone && TONES[tone],
        className,
      )}
    >
      {tone ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <ContourLines
            className={cn("h-full w-full", CONTOUR_TONES[tone])}
            rings={rings}
          />
        </div>
      ) : null}
      {children}
    </section>
  );
}
