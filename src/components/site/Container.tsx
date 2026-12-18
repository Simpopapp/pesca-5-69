import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[84rem] px-[clamp(1.25rem,5vw,4rem)]", className)}>
      {children}
    </div>
  );
}
