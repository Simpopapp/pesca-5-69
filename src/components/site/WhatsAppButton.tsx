import type { ReactNode } from "react";

import { whatsapp } from "@/content/site";
import { cn } from "@/lib/utils";

const VARIANTS = {
  solid: "bg-moss text-primary-foreground hover:bg-moss-deep",
  outline: "border border-moss text-moss hover:bg-moss hover:text-primary-foreground",
  clay: "bg-clay text-primary-foreground hover:bg-clay/90",
} as const;

/** Chamada para o WhatsApp com a mensagem de contexto já preenchida. */
export function WhatsAppButton({
  message,
  children,
  variant = "solid",
  className,
}: {
  message: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS | undefined;
  className?: string | undefined;
}) {
  return (
    <a
      href={whatsapp(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 font-sans text-sm font-medium transition-colors",
        VARIANTS[variant],
        className,
      )}
    >
      {children}
    </a>
  );
}
