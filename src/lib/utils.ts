import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * O tailwind-merge classifica qualquer `text-<algo>` desconhecido como cor de
 * texto. Sem registrar a escala própria do sistema, `text-h2` era descartado
 * quando aparecia junto de `text-foreground` ou `text-on-deep`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-eyebrow",
        "text-data",
        "text-lead",
        "text-h3",
        "text-h2",
        "text-h1",
        "text-figure",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
