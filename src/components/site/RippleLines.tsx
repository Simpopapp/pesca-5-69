import { cn } from "@/lib/utils";

/** Ondulações concêntricas que se expandem em loop lento. */
export function RippleLines({
  className,
  rings = 5,
}: {
  className?: string | undefined;
  rings?: number | undefined;
}) {
  const count = Math.max(2, rings);

  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          className="ripple__ring"
          cx="300"
          cy="300"
          r={60 + i * 55}
          stroke="currentColor"
          strokeWidth="1"
          style={{ animationDelay: `${i * 1200}ms` }}
        />
      ))}
    </svg>
  );
}
