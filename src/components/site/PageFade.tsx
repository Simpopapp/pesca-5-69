import type { ReactNode } from "react";

import { useRouterState } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/**
 * Envolve o conteúdo da rota e reapresenta a página a cada troca de caminho.
 * A chave no pathname é o que faz a animação tocar de novo.
 */
export function PageFade({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div key={pathname} className={cn("page-fade", className)}>
      {children}
    </div>
  );
}
