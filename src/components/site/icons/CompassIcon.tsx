import { cn } from "@/lib/utils";

/** Rosa dos ventos. */
export function CompassIcon({ className }: { className?: string | undefined }) {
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
      <circle cx="16" cy="16" r="12" />
      <path d="M21 11l-3.4 7.6L10 21l3.4-7.6z" />
      <path d="M16 2v3M16 27v3M2 16h3M27 16h3" />
    </svg>
  );
}
