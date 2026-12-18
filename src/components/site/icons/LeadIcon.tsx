import { cn } from "@/lib/utils";

/** Chumbada. */
export function LeadIcon({ className }: { className?: string | undefined }) {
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
      <path d="M16 3v7" />
      <path d="M11 10h10l-2 13h-6z" />
      <path d="M12.6 16h6.8" />
    </svg>
  );
}
