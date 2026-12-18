import { cn } from "@/lib/utils";

/** Anzol. Traço na cor corrente, sem preenchimento. */
export function HookIcon({ className }: { className?: string | undefined }) {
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
      <path d="M16 3v10a6 6 0 1 1-6-6" />
      <path d="M13 5.5 16 3l3 2.5" />
      <path d="M10 7.5 8 10l3 .8" />
    </svg>
  );
}
