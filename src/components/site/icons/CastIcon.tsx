import { cn } from "@/lib/utils";

/** Linha lançada em arco. */
export function CastIcon({ className }: { className?: string | undefined }) {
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
      <path d="M4 27C9 9 21 5 28 9" />
      <path d="M28 9l-4.6-1.2M28 9l-1.4 4.4" />
      <circle cx="4" cy="27" r="1.6" />
    </svg>
  );
}
