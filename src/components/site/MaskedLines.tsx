import type { ReactNode } from "react";

import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

type Heading = "h1" | "h2" | "h3" | "h4";

/**
 * Título que emerge linha a linha por trás de uma máscara.
 * Com `prefers-reduced-motion` o conteúdo já nasce visível.
 */
export function MaskedLines({
  lines,
  as = "h2",
  className,
  delay = 0,
  stagger = 90,
}: {
  lines: ReactNode[];
  as?: Heading | undefined;
  className?: string | undefined;
  delay?: number | undefined;
  stagger?: number | undefined;
}) {
  const { ref, revealed } = useReveal<HTMLHeadingElement>(0.25);
  const Tag = as as "h2";

  return (
    <Tag
      ref={ref}
      data-revealed={revealed ? "" : undefined}
      className={cn("masked", className)}
    >
      {lines.map((line, index) => (
        <span key={index} className="masked-line">
          <span
            className="masked-line__inner"
            style={{ transitionDelay: `${delay + index * stagger}ms` }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
