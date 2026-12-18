import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

function ring(cx: number, cy: number, rx: number, ry: number): string {
  return `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${rx * 2} 0 a ${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
}

/**
 * Curvas de batimetria: a assinatura gráfica do pesqueiro.
 * Desenha-se quando entra na viewport.
 */
export function ContourLines({
  className,
  rings = 8,
}: {
  className?: string | undefined;
  rings?: number | undefined;
}) {
  const { ref, revealed } = useReveal<SVGSVGElement>(0.2);
  const count = Math.max(2, rings);

  return (
    <svg
      ref={ref}
      data-revealed={revealed ? "" : undefined}
      className={cn("contour pointer-events-none", className)}
      viewBox="0 0 800 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: count }, (_, i) => {
        const k = i / (count - 1);
        return (
          <path
            key={i}
            d={ring(400, 300, 90 + k * 330, 60 + k * 230)}
            stroke="currentColor"
            strokeWidth={1}
            opacity={0.18 + k * 0.34}
          />
        );
      })}
    </svg>
  );
}
