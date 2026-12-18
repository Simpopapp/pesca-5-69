import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Faixa contínua. A lista é duplicada para o loop fechar sem salto. */
export function Marquee({
  items,
  className,
}: {
  items: ReactNode[];
  className?: string | undefined;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("overflow-hidden", className)}>
      <div className="marquee">
        {doubled.map((item, index) => (
          <div key={index} className="flex shrink-0 items-center">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
