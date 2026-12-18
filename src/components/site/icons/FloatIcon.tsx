import { cn } from "@/lib/utils";

/** Boia de pesca. */
export function FloatIcon({ className }: { className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="16" cy="19" r="8" />
      <path d="M16 11V4" />
      <path d="M8.6 19h14.8" />
      <path d="M16 27v2" />
    </svg>
  );
}
